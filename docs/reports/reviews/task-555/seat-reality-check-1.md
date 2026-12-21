Seat: reality-check
Head: 493ec1d2b817a2b190404620c92f14b22f8d2575
Plan: task-555 at 493ec1d2b817a2b190404620c92f14b22f8d2575

Scope and method: read-only. I read the card whole (the 659-line file, called "card" below, with its line numbers), the pre-ruling, the sibling route, library and types, the sibling tests' headings and key cases, migrations 338, 339, 342 and 344, the seed shape, the mock v27 lines, renovation.js, read-stored.ts, the helpers, the lane-close hook and the engineering standards. I ran no suite, no database and no Python. I used `node -e` only to print JSON and do arithmetic. One stray `python3` word in a command line was blocked by the hook and ran nothing. I did not re-open any of the nine pre-ruled points. None is contradicted by the code at the head. Finding 3 touches the exploit reading but not the ruled revert point.

### reality-check#1 MED: the plan routes the same field fault to two different codes, so T7 and T9 cannot both pass as written
Evidence:
- card:130 (3.2) "all four required; additionalProperties false". The schema holds type, minimum and maximum keywords, and `types.ts` "builds its zod schemas from this file only" (card:155).
- card:132 (3.3) "footprint_sqft missing, not a finite number, more than two decimals, or outside [min, max]: 400 FOOTPRINT_NOT_ALLOWED".
- card:134 "basement missing or not one of the three words: 400 BASEMENT_REQUIRED".
- card:136 "any other shape fault (an extra key, a bad parcel_id, a non-object): badRequestZod, 400".
- card:206 T7 "a string, null and three decimals are refused with the mock sentence"; T9 "a fourth word and a missing key are refused with the mock sentence".
- The sibling shows the conflict. `src/app/api/parcels/lot-size/types.ts:38-44` parses once with zod, and any failure becomes `badRequestZod` (code VALIDATION_FAILED, message "Request validation failed"). A string or missing key fails the zod type and required rules before any hand check runs.
- Zod will also catch values outside the schema's own minimum and maximum (for example 0, -5 or 100001) with VALIDATION_FAILED. A value inside the schema range but outside the settings range (for example 50) would get FOOTPRINT_NOT_ALLOWED. That gives two codes for one field.
- The plan does not say whether the hand checks run before zod, nor how zod issues on footprint_sqft, storeys and basement are mapped.
- AC4 and T10 (footprint before basement) also need hand-ordered checks. Zod's flatten returns all issues at once and has no order.

Fix: state in 3.3 that `parseHouseDetailsBody` takes the keys and types first, in the mock order (footprint, then basement; storeys placed explicitly). It maps any zod issue on those three fields to the field's own code. Only extra keys, a bad parcel_id and a non-object go to badRequestZod. Add a test row for each (missing, string, null, below schema minimum, above schema maximum).

### reality-check#2 MED: the 409 for a partial stored set has no defined body, and a strict response view cannot hold one
Evidence:
- card:141 (3.4) "any found answers 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored view in details ... A partial set (one or two of the three) is also 409".
- card:154 (3.6) the view is "{ footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }", strict, with all members required.
- The sibling view is `.strict()` with required fields (`types.ts:47-55`) and is built from one whole row. A partial set has no complete view. Building it either fails the strict parse (a 500 on a path meant to be a 409) or needs a nullable member that the plan does not declare.
- Nothing says whether `entered_at` of a partial set is the newest or the oldest row.
- The sibling wraps the view (`lot-size-entry.ts:304` `{ lot_size: entryView(...) }`). The plan never says whether `data` and `details` carry the bare view or a wrapper key. 3.12 binds task-556 to this shape.

Fix: define the partial 409 as `details: { house_details: null, present: [keys] }`, or a view with null members. Also name the wrapper key for 200 and 409, and pin both in T13.

### reality-check#3 MED: no plausibility check against the lot, and entries are first-writer-wins and shared (RR-0464 exploit reading)
Evidence:
- card:140 reads the lot only for its id: "SELECT p.id AS parcel_pk FROM parcels p WHERE p.parcel_id = $1".
- card:169: the entry is "per lot, shared and entered once" and nothing reverts it until task-213.
- Any account in `parcelToolAccess` passes, including `lead_gen_transitional` (`tool-gate.ts:12-17`), and the bucket is 5 a day per uid. A trial account can therefore pre-empt a lot with a wrong footprint that every viewer's renovation rows then use, with no correction until a revert exists. The engine accepts any positive footprint (`renovation.js:31`, `:136`).
- The mock itself only checks `fp >= 100` (v27 :6726), so 9,999 sq ft (929 m2) is accepted on a 150 m2 lot.
- The sibling guards the same class of slip with the City ratio (`lot-size-entry.ts:150-155`). CLAUDE.md's reality-check rule asks for a cross-field invariant.
- The plan's only mitigation is the switch seeded 0 to 0 (card:169), so no harm lands today.

Fix: either read `p.lot_size_sqm` in the same lot SELECT and refuse a footprint_m2 above the lot area (when known and above 0) with its own code, or add this to section 6 as a named, accepted limit. Make the flip rule in 3.9 also require a decision on it.

### reality-check#4 MED: the stored entry and the response carry no sq ft, so "see details always has the inputted data" (RR-1228) is not met without UI maths
Evidence:
- The column is footprint_m2 NUMERIC(12,2) (`342:31`). The typed sq ft is not stored; the sibling does store it (`typed_value` and `typed_unit`, `lot-size-entry.ts:321`).
- card:154 (3.6) the view has `footprint_m2` and no `display`. The sibling view has `display` (`lot-size-entry.ts:278-284`).
- Spec 136 fe.05, quoted at card:107: "no maths in the UI".
- Hand values: 100 sq ft stores 9.29, which is 99.996 sq ft back. 1,020 stores 94.76, which is 1,019.99 back. Whole-number entries round back correctly, but 3.3 accepts two decimals, so 1,020.55 would show as about 1,020.5 or 1,021.
- task-556 must therefore convert m2 back to sq ft on screen, which breaks fe.05 and may differ from what the user typed.

Fix: add a server-formatted `footprint_display` ("1,020 sq ft") to the view and to the 409 details. Alternatively restrict the typed footprint to whole square feet, which matches the mock's `step="10"` and integer placeholder. Whichever is chosen, 3.12 and the task-556 note must say so.

### reality-check#5 LOW: AC8 "no typed value appears in any log line" cannot be guaranteed on a database failure
Evidence:
- card AC8: "No typed value appears in any log line".
- `src/features/leads/api/error-mapping.ts:80-85` `internalError` calls `logError('[api/internal-error]', cause, ...)`.
- `src/lib/logger.ts:35` `console.error(tag, err)` prints the whole error object, and Sentry gets it too. A pg CHECK or numeric-overflow error carries `detail` such as "Failing row contains (..., footprint_m2, 94.76, ...)". `withApiEnvelope` logs the cause the same way.
- T21 only tests the context whitelist, not the error object. The sibling has the same property.

Fix: reword AC8 to "no typed value in the route's own log lines and context", or log a reduced error (code and constraint name only) in this route's catch. Add one test where the thrown error has a `detail` containing the typed value.

### reality-check#6 LOW: the refused-body acceptance is sound for now, but the cost is understated and the body is unbounded
Evidence:
- card:168: "a caller with a plan can send refused bodies at the cost of two reads each (the settings read and the entitlement read)".
- Real cost: `getCurrentUserContext` with `needsTrade:false` already does the lead_gen entitlement read (`get-user-context.ts` around :108). For a 'trial' account it also runs `applyTrialExpirationIfNeeded`, which can write, so a write precedes the switch. Then come the settings read and the parcel_tool entitlement read. That is 3 reads (plus a possible write) per refused request, and about 4 queries for an unentitled account, which is never rate-limited at all.
- Nothing caps the body: `request.json()` reads the whole body before any check and before the bucket. card:130 lists a closed key set but no size limit.
- Under the standards, rate limiting is a middleware duty (Spec 00:92), and `src/middleware.ts` has none for this route.
- The acceptance is defensible because the sibling does the same, AC1 fixes the order, and the switch is off. It is not "two reads".

Fix: correct the sentence to three reads and a possible trial write. Add a cheap Content-Length cap (a few hundred bytes) as a 400 before `request.json()`, since `ErrorStatus` has no 413. Optionally count refusals in a separate coarse bucket, which leaves the AC1 order intact. T26 can stay.

### reality-check#7 LOW: the settings reader lacks the sibling's integer and ordering checks
Evidence:
- card:150 only says "a missing row or a value outside its seed bounds throws".
- The sibling also requires `Number.isInteger(per_day)` and min below max (`lot-size-entry.ts:99-101`).
- Upstash `slidingWindow(2.5, ...)` would receive a non-integer limit (`rate-limit.ts:88`).
- The footprint seed bounds are min 1 to 1000 and max 1000 to 100000 (card:148), so min equal to max (1000, 1000) is reachable.
- storeys_max has bounds 1 to 10 and could be set to 3.7.

Fix: in the reader, require per_day to be an integer, footprint min below max, and storeys_max to be a multiple of the step. Add them to T20.

### reality-check#8 LOW: the half-step check is not specified, and T8 skips the float edges
Evidence:
- card:135 says only "not a half step". The engine's own test is `Math.abs(st*2 - Math.round(st*2)) < 1e-9` (`renovation.js:136`). NUMERIC(12,2) rounds on insert (`342:31`).
- A tolerant route test would store 2.5000001 as 2.50 and 2.504 as 2.50, a value other than the one typed. The CHECK at `342:41` sees only the rounded value.
- T8 (card:206) lists 0.5, 1, 2.5, 4 (pass) and 0, 0.25, 1.3, 4.5 (refused). It has no -1, no 2.5000001, no 2.504, no exponent form, no string.

Fix: specify `Number.isInteger(storeys * 2)`, which is exact for halves in binary floating point. Add 2.5000001 and 2.504 (refused) and 1e0 (accepted). Add a lifted storeys_max case, for example 10 with 4.5 accepted.

Value-by-value results for the plan as written:
- Footprint (typed sq ft, checked before conversion):
  - 100 passes and stores 9.29.
  - 9,999 passes and stores 928.94.
  - 99.99 and 9,999.01 are refused.
  - 100.005 is refused as more than two decimals, with the same sentence "Enter the footprint in square feet.".
  - 1e2 parses as 100 and passes.
  - NaN cannot occur in JSON. "NaN" or "1020" as strings are refused; the code is unresolved (see finding 1).
  - -5 and 0 are refused.
  - The conversion hand values 94.76, 9.29 and 928.94 were checked by arithmetic.
- Storeys:
  - 0.5, 1, 2.5 and 4 pass.
  - 0, 4.5, 0.25 and 1.3 are refused.
  - 2.5000001 depends on the unspecified check (this finding).
- Basement: only the lowercase words pass, matching the enum in `342:42` and `read-stored.ts` BASEMENT_WORDS.

### reality-check#9 LOW: a lost race must key on the constraint, and the post-rollback read must be allowed to find nothing
Evidence:
- card:143: "a lost race (23505 on uq_parcel_owner_inputs_active) answers the same 409 ... never a 500".
- The sibling tests only `code === '23505'` (`lot-size-entry.ts:286`). Any other unique violation (such as a primary key) would be reported as 409 "already entered".
- The plan has no branch for the post-rollback read returning no active rows.

Fix: test `constraint === 'uq_parcel_owner_inputs_active'`. If the re-read finds no active set, answer a sanitised 500, not 409. Add both to T14.

### reality-check#10 LOW: CSRF, content type and origin are not addressed
Evidence:
- `request.json()` ignores Content-Type (`lot-size/route.ts:69`), and `src/middleware.ts` has no Origin check.
- Auth is a Supabase cookie or a Bearer token. The cookies are `httpOnly, secure, sameSite: 'lax'` (`src/lib/supabase/server.ts:33`, `middleware.ts:41`), so a cross-site POST does not carry them.
- That is adequate for now, but card:163-172 does not state it.

Fix: add one line to 3.9 saying CSRF is covered by SameSite=lax plus the JSON body. Optionally require `Content-Type: application/json` and answer 415, which exists in `ErrorStatus`. Keep the existing lock that the cookie is never `sameSite: 'none'` (`maxbld-account-actions.infra.test.ts:251`).

### reality-check#11 LOW: a 409 returns another lot's stored entry without the report meter
Evidence:
- card:172: "the route imports no openReport ... and writes no usage row".
- card:141: the 409 carries the stored view. An entitled caller who sends a valid body for any lot learns whether it has an entry and the values, with no metered view. This is bounded by the daily bucket, and the data is user-entered and shared by rule. It is not the proprietary cost model.

Fix: record it as accepted in 3.9. Nothing to change in code.

### reality-check#12 NIT: AC1 wording "before any other read or write" is not literally true
Evidence:
- AC1 says the switch answers "before any other read or write". `getCurrentUserContext` runs first and reads the lead_gen entitlement, with a possible trial-expiry write (see finding 6).
- The sibling is the same.

Fix: say "before any other read or write of this route".

### reality-check#13 NIT: the refusal order for storeys is not stated
Evidence: AC4 and T10 pin only "footprint, then basement". Storeys sits between or after them (card:135 lists it last).

Fix: state "footprint, storeys, basement" or "footprint, basement, storeys", and pin it in T10.

### reality-check#14 NIT: T17 "a thrown third row propagates" is vacuous with a single statement, and part (g) cannot plant a bad basement word through the library
Evidence:
- card:206 T17 describes a thrown third row, but the plan's own design is one INSERT of three rows (card:142).
- card:210 (g): "a planted bad basement word is refused (23514)". The library's own word check would refuse the value before the database does, so the planted value must go in by raw SQL.

Fix: reword T17 as "the one INSERT carries all three rows and the pool receives no write". In (g), plant the bad word with a direct statement.

### reality-check#15 NIT: the leak scan in api.infra.test.ts is narrow
Evidence: card:171 relies on `api.infra.test.ts:707-720`. That scan only matches `/message:\s*err\b/` and `/message:\s*err\s+instanceof/`. A `cause.message` passed to `err()` is not caught (the refusal mapping does exactly that, but with fixed strings).

Fix: T22 and the refusal construction are the real locks. Add a source pin that `HouseDetailsRefusal` messages are string literals.

### reality-check#16 NIT: three loose ends for descriptors, content and the task-556 note
Evidence:
- The seed has no `on_invalid` field. The keys are only `default, type, min, max, description, admin, enum`. The posture lives only in the descriptor. The sibling descriptor gives `on_invalid: "fail"` even to the switch (`contract_parcels_lot_size_entry.descriptor.json:300`), while the reader reads it as off. 3.8 says "on_invalid fail" for all five without saying so.
- The migration description for `house_details_entries_per_day` ends "CONSUMED by the house-details entry library", but the sibling names the route for per_day (`seed user_lot_size_entries_per_day`: "CONSUMED by the lot-size entry route").
- The mock sends label text as the basement value. The mock takes the value from `b.dataset.bs`, set from the labels "None", "Unfinished", "Finished" (v27 :6143), but the server accepts only lowercase.

Fix: state the per-key posture in 3.5 (switch off-reads, four fail-closed while on), name the route for per_day, and add the lowercase rule to the task-556 note (card 9.1).

## Items I checked and found correct (no finding)
- The helpers match the plan's use:
  - `unauthorized()` is 401 and `forbiddenSubscription()` is 403 SUBSCRIPTION_REQUIRED (`error-mapping.ts:13,28`).
  - `rateLimited(remaining, retryAfterSec)` is 429 with a Retry-After header (:46).
  - `badRequestZod` is 400 and carries only zod's flatten (:51), with no input values.
  - `internalError` answers a generic 500 and logs the cause server-side (:80).
  - `err` accepts 400, 401, 403, 404, 409, 429 and 500 (`envelope.ts:34`).
  - `withApiEnvelope` sanitises pg errors to DATABASE_ERROR.
  - `withRateLimit` takes `{key, limit, windowSec}` and returns `{allowed, remaining}`. It fails closed in production on an Upstash error, and the limiter cache is keyed by limit and window while the bucket key carries the route, so there is no collision with parcels-lot-size.
  - `parcelToolAccess` is a single shared gate that propagates a thrown read.
  - `ensureLotRecord` never throws and returns a RecordOutcome (`report-record.ts:196-205`).
  - `withTransaction` rolls back and rethrows.
  - `formatDateDmy` is at `lot-size-entry.ts:113-117`, Toronto time.
- Order and information exposure:
  - The plan's order (auth, switch, entitlement, JSON, parse and field checks, rate limit, transaction, ensureLotRecord) equals the sibling's `route.ts:7-17` and the AC1 text.
  - An unentitled caller never reaches the body, the lot or the entry (403 comes first). The only thing an unentitled signed-in caller learns is the switch state (ENTRY_OFF versus SUBSCRIPTION_REQUIRED). That is the sibling's behaviour and harmless.
  - The 500 body carries no message text.
- Data shapes and the engine:
  - 342 columns, types and CHECKs are as the plan reads them: NUMERIC(12,2), word set none/unfinished/finished, storeys `value_num * 2 = trunc(value_num * 2)`, source `'user'`, partial unique index `uq_parcel_owner_inputs_active`.
  - The engine reads the same keys and units: `owner.footprint_m2` in m2, `owner.storeys` as a number, `owner.basement` as a word (`renovation.js:31-35`, `:133-138`). `RECORD_INPUT_SQL` (`read-stored.ts:93-103`) takes the greatest entered_at and reverted_at, and `ownerInputOf` parses the NUMERIC text.
  - The basement words in `building-types.json` equal the 342 words.
  - `parcels.parcel_id` is unique (`parcels_parcel_id_key`) and varchar(20), so the pattern `^[A-Za-z0-9_-]{1,20}$` fits.
  - 1020/10.7639 = 94.7612, which rounds to 94.76. 100 gives 9.29. 9999 gives 928.94 (checked by arithmetic).
  - The mock values and both sentences match v27 :6141, :6708 and :3021, and the submit rule at :6726 is footprint then basement.
- "Entered once" under concurrency is sound: the partial unique index serialises two inserts, the loser gets 23505 after the winner commits, and the loser's rollback then leaves the winner's rows visible for the re-read (see finding 9 for the constraint-name refinement). One statement with three rows in a fixed order cannot deadlock itself, and NOW() gives one entered_at.
- Migration 347 as planned:
  - The table's columns are `variable_key, variable_value, variable_value_json, description` (`schema.ts:502-508`), with `updated_at` defaulted.
  - The plan's four-column INSERT with `ON CONFLICT (variable_key) DO NOTHING` inside BEGIN/COMMIT and a comment-only DOWN is the exact 338/339 form.
  - Bounds 0 to 0 and `admin.hidden: 'internal'` match the sibling switch seed.
  - The reader reads off when the row is absent or not exactly 1 inside the seed bounds, and throws for the other keys only while on.
- Rehearsal schedule:
  - It is workable. `check-lane-close.mjs:1694-1716` needs one pass whose `target=` line matches `^(127.0.0.1|localhost):55322(/|$)` and a line `migration=<basename> sha256=<64 hex>`. The sample pass `MB42-342/REHEARSAL.pass` has both.
  - The lane has no database; the orchestrator rehearses and writes the pass; the lane runs the review diff afterwards. A later edit of the file needs a new rehearsal.
- Pins and counts: all counts and line numbers cited in the pin table match the tree at this head (surface-conformance :311, :344, :597 with 40, 148, 715 and 182; surface-validate :114; admin-media :43 equal to 93; converted-surfaces expected_count 40; the rule-lists row at :136; the ROUTES table of seven rows with TRACKED = slice(3); the arithmetic 734, 154, 99, 184, 41 and 27). The 19 content keys follow `FormBinding.tsx` (the sibling has the same seven error keys). The two expected consumer-registry rows (parcels.id and parcels.parcel_id) follow the sibling's registry rows.
- Personal data: a footprint, storeys or basement entry is a property fact, not personal data on its own. It becomes linkable only through `entered_by` (a uid FK with ON DELETE SET NULL, never returned). `done()` logs uid, outcome, parcel_id (pattern-limited, null before the body is read) and duration, never the body.
- AC proof without a live database (the mocked-route harness as the sibling uses):
  - AC1 by T3, T4, T24 and T26; AC2 by T6; AC3 by T7 and T16; AC4 by T8, T9 and T10; AC6 by T13 to T15; AC7 by T23; AC8 by T18, T21 and T22; AC9 by T1, T20 and the migration test; AC11 to AC13 by the pin table and the generators' check forms.
  - AC5 (atomicity) and the real concurrent-race half of AC6 need the database, so part (g) on the test stack is the only proof. AC10 and AC15 to AC17 are process rules with no test.
  - No test would pass with the route deleted, since all import it. The two soft ones are T17's third-row clause and T26, which pin accepted behaviour.
- Size (section 6): I found no file the plan changes that it did not count. The generated groups JSON and the groups script share one 600-byte line, which is immaterial.

## Unverified
- The real compute time of `ensureLotRecord` in the request path, and whether a platform timeout between commit and response is handled. The 409-with-stored-view design makes a retry safe.
- Whether `zod.fromJSONSchema` rejects a numeric value of exactly Infinity or accepts "1e400" as a number. This only matters if finding 1 is not fixed.
- That `generate-surface-registry.mjs` accepts a FORM surface whose entry_request carries minimum, maximum and storeys keywords, and the exact 19 keys. The plan derives them by hand from `formTree`.
- That the consumer-registry write yields exactly two new rows (parcels.id and parcels.parcel_id); the plan makes any other result a STOP.
- That the test stack holds migration 342 now, and that part (g) passes with `auth.users` rows created (the existing parts use `INSERT INTO auth.users (id) ... ON CONFLICT DO NOTHING`, `parcel-owner-inputs.db.test.ts:41`). The new part has never run.
- The rest of the card past line 560 (the notes and later checklists) was scanned for the sections that matter here. The 2,975-snapshot readers list was not re-run.
