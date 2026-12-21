Seat: integration
Head: 493ec1d2b817a2b190404620c92f14b22f8d2575
Plan: task-555 at 493ec1d2b817a2b190404620c92f14b22f8d2575

Method. I read the card, the pre-ruling, the route rulings and the grounding rulings, then opened the code. Card line numbers below are lines of the task-555 card file. Nothing was written, run or checked out. The only commands run were grep, sed, ls and read-only `node -e` parses of committed JSON.

I opened 43 readers: the 41 listed under "Items I checked and found correct" plus layer3-catalogue (a section 10 omission, finding 6) and logic-var-admin-declarations. Of the sections 10 and 5 lines I traced, none gave a wrong "not changed" verdict on the seed loops. The failures are elsewhere. One generator writes a file that is off the Files line (integration#1). The plan has an internal contradiction in the body checks (integration#2). The queue row and the migration claim are missing from the pre-launch list (integration#3). The task-556 contract has gaps (integration#4). Section 10's reader list has omissions and wrong reasons (integration#6).

### integration#1 HIGH: the write form of the groups generator (plan section 4 step 3) rewrites scripts/steps/_schema/programme-items.json, which is on neither the Files line nor the must-not-move list
Evidence.
- Card line 193: "3. node scripts/generate-logic-variable-groups.mjs; check --check."
- scripts/generate-logic-variable-groups.mjs:1439 sets `const totalCount = Object.keys(seed).length;`. Lines 1457-1473 then do: `const PROGRAMME_ITEMS_PATH = path.join(ROOT, 'scripts', 'steps', '_schema', 'programme-items.json');` ... `const refreshed = admin1.evidence.replace(/^\d+ of \d+ scripts\/seeds\/logic_variables\.json keys carry admin\.hidden === "unclassified"/, ...)` ... `fs.writeFileSync(PROGRAMME_ITEMS_PATH, piOut);`. Write mode only. `--check` never writes it.
- The committed ADMIN-1 evidence reads "0 of 1097 scripts/seeds/logic_variables.json keys carry ...". The seed holds 1111 keys now, 1116 after this card. I ran the generator's own replace regex over the committed text in `node -e` and it matched and changed the string. So the write form moves this file.
- scripts/hooks/check-lane-close.mjs:832 refuses with "N changed path(s) are outside the task's Files line". That is the same lane stop as the last two cards.
- Counter-evidence. The last five seed-adding commits (c67aebc19, 7cdc9f5e9, b10aeffc1, 43ce2f204, a6c1b482a) moved groups.json or the seed, but programme-items.json last changed at 42b4b7932 (seed then 1097 keys). Those lanes must have reverted the file, never run the write form, or hand-edited groups.json. I could not tell which.
- The plan's must-not-move list (card line 201) does not name this path, and section 10 has no line for it.
Fix. Either add scripts/steps/_schema/programme-items.json to the Files line and to the step 3 text ("the write form also refreshes the ADMIN-1 evidence count"), or have the lane `git checkout` that one file after the write and state that. Check at least `generate-programme-backlog.mjs --check` (pre-commit) afterwards; the generated 122-programme-backlog.md contains no count, so I expect it to stay green.

### integration#2 HIGH: plan 3.2 and 3.3 contradict each other, so the codes task-556 binds to cannot be produced as written
Evidence.
- Card line 130 (3.2): "all four required; additionalProperties false" and "route_request = entry_request + parcel_id" (pinned by T25). The form schema keeps `enum`, `required`, `minimum` and `maximum`, because the 19 content keys include errors.enum, errors.minimum and errors.maximum (card line 160).
- Card line 129, step (5): "one strict parse and the field checks of 3.3 (400)".
- Card line 134 (3.3): "basement missing or not one of the three words: 400 BASEMENT_REQUIRED". Card line 132: footprint "missing, not a finite number ... or outside [...]: 400 FOOTPRINT_NOT_ALLOWED".
- The sibling parses with `z.fromJSONSchema(CONTRACT.route_request)` (src/app/api/parcels/lot-size/types.ts:20-24, :46-50). Any schema fault returns `{ ok:false, zod }`, which maps to the generic `badRequestZod`. A fourth basement word, a missing basement, a string or null footprint, or a footprint of 200000 (above the schema maximum of 100000, card line 152) would fail the zod parse first. The route would answer generic 400, never BASEMENT_REQUIRED or FOOTPRINT_NOT_ALLOWED.
- T7 (string, null refused "with the mock sentence"), T9 (fourth word and missing key "refused with the mock sentence") and T10 (footprint before basement) cannot pass as written. The order "footprint before basement" is also meaningless while zod reports all issues in one parse.
- Card line 135 and AC4 leave the position of storeys in the order unstated.
Fix. State the mapping in 3.1 step 5: either the route parses with a body schema that has no enum, required or range keywords for these three fields and the library does the checks in the order footprint, basement, storeys; or the route maps zod issues by path to the three codes in a fixed order. Pin the choice in T25, and say it in the note on task-556.

### integration#3 MED: the pre-launch list never says who writes the MF-143 queue row, the claim of migration 347 and the Next free id move, and card lines 332/270 say the opposite
Evidence.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:285 and :321-323: an added migration is refused `FAIL:Q:id-no-row:mig-347` unless some queue line names it. The test is `migrations?\b[^\n]{0,60}?\b0*347\b`. A new `**MF-143` heading at or above the Next free id gives `id-unclaimed`.
- .cursor/MCFRONTEND-QUEUE.md at head has no MF-143 row and no line naming migration 347 (grep: none). Line 5 reads "Next free id: **MF-143**".
- The Files line (card line 41) names `.cursor/MCFRONTEND-QUEUE.md`. But section 4 has no queue edit, and card line 332 says "this lane writes no queue line (the orchestrator's row)". Precedent (queue rows at lines 501 and 506) shows the orchestrator writes the row "at the lane launch" and that the row names the migration.
- The "Before launch" list (card lines 605-612) has seven items and none of them is the queue row, the migration claim or the Next free id line.
- Section 10 (card line 270) says "mcbylaws-queue-check.mjs: ... the new rows follow the form and the lines move with them", but never says whose rows.
- AC17 needs "queue row MF-143" for the McFrontend gate.
Fix. Add a pre-launch checklist item: the orchestrator writes row MF-143, naming migration 347 and the Next free id, on the board before launch. Say plainly in section 4 whether the lane or the orchestrator edits .cursor/MCFRONTEND-QUEUE.md. If the orchestrator does, drop it from the lane's Files line or label it "orchestrator, at launch".

### integration#4 MED: the contract task-556 binds to (3.12 and the note on task-556) leaves strings and facts undefined
Evidence.
- Card line 175 (3.12): "the refusal codes and messages of 3.3 and 3.4 with their details".
  - 3.4 (card line 141) gives the code HOUSE_DETAILS_ALREADY_ENTERED and 404 PARCEL_NOT_FOUND but no message text for either.
  - STOREYS_NOT_ALLOWED has only "a plain API text (3.8, the ruled text of point 2)" and no text. INVALID_JSON does have text (card line 129).
  - The note on task-556 (backlog task-556, line 80) lists the twelve strings: ten content keys plus the STOREYS_NOT_ALLOWED and ENTRY_OFF messages. HOUSE_DETAILS_ALREADY_ENTERED and PARCEL_NOT_FOUND are not among the twelve, so no card re-checks them against the mock before the flip.
- 3.12 does not say the declared surface is web only (card line 158, "platforms web"). task-556's own title says "on the phone and the web". src/tests/surfaces/surface-goldens.ts:104-105 throws for any non-web target without an entry in MOBILE_GOLDEN_TESTS. No FormBinding exists for mobile (surface-goldens.ts header: "Only the web target has a binding today"). Adding mobile in task-556 moves pins 1 to 5 again, and the emitter writes mobile slices.
- 3.7 (card line 155) says the contract's `settings` holds "the five keys". The sibling maps short name to full seed key: lot-size-entry-contract.json `settings` is `{"enabled":"user_lot_size_entry_enabled",...}`. The plan does not say the house-details contract does the same. 3.12 exports `enabled, footprint_min_sqft, ...` as short names. The load-time equality check is undefined.
- The 200 and 409 view (card line 154) carries `footprint_m2` only. The sibling view also carries a server-formatted `display` ("3,120 sq ft · 290 m²", lot-size-entry.ts:112). The note on task-556 says "the page shows the entry through the report's own rows after it re-reads", so this is not blocking. But a 409 on the form cannot show the typed sq ft, and m2 stored to two decimals does not round-trip a typed sq ft exactly.
Fix. Define the message text of HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND and STOREYS_NOT_ALLOWED in 3.3 and 3.4, and list them in the note on task-556. State "web only; a phone form changes platforms and re-pins" in 3.12. Say in 3.7 whether `settings` maps short name to full seed key.

### integration#5 MED: the plan's Permission paragraph (card lines 239-240) is stale against RR-1235
Evidence. Card line 239 describes the standing permission question as unanswered. MORNING-DECISIONS.md:6718-6722 (RR-1235): "Ruled: the words form may be used now." The reading there says "'now' covers the task-555 work commit", and the standing form is not ruled.
Fix. Cite RR-1235 in section 7 so the lane's brief and the denial-stop text agree. Keep the denial stop only as the fallback. This does not change the commit shape.

### integration#6 LOW: the section 10 reader list has unlisted readers and some wrong reason lines. I found no wrong conclusion.
Not listed anywhere in section 10 (all green once the generated copies are current):
- src/tests/variable-effect.infra.test.ts (compares the committed logic-variable-effect.json with the derivation in scripts/analysis/gates/variable-effect.mjs; this is the test behind the claim at card line 153)
- src/tests/logic-variable-groups.infra.test.ts (runs the groups generator with --check on the real seed; it also includes the RED "seed key naming a group absent from GROUP_ORDER" fixture)
- src/tests/logic-vars-registry.infra.test.ts (--check of the registry doc)
- src/tests/control-panel.ui.test.tsx (renders every key in GROUPS; the 220 seq-band count is unaffected)
- src/tests/global-config-card-stepfor.logic.test.ts
- src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts (SEED_FILES lists logic_variables.json, but PINNED_SHA holds only the catalogue, switchboard and buildingTypes; the seed is not hash-pinned)

Wrong reason lines:
- src/tests/assert-lifecycle-phase-distribution.infra.test.ts is listed as "reads named seed keys only". It has a whole-seed filter at :342 (`Object.entries(seed).filter(... lifecycle_seq_band_ ... default === null)`). The conclusion is still right.
- Card line 262 says the 22 loops were "each read" and the rest "were not each read by eye". About 90 lines carry the identical boilerplate "reads named seed keys only; none of the five added keys is among them". That text proves nothing per file.
- Card line 191 says "Spec 126 is edited before this run (the generator reads it, :92)". scripts/violations/generate-surface-registry.mjs:92 is only `const SPEC_126 = '...'`, used in generated header text. There is no read and no ordering constraint. Harmless.

Fix. Add the six paths with "green after regeneration" and correct the :342 reason. Keep the builder's wide related run as the second check, as the plan already says.

## Section 10 and pin table coverage (duty 2)

Pins keyed on a count, position or name shape, all with a prior value, new value and twin in section 5:
- surface-conformance.logic.test.ts :311, :344 and :597.
- surface-validate.logic.test.ts :114-116. The quoted whole string equals the committed string.
- admin-media.golden.test.ts :43 (93 to 99) and :72.
- control-panel.logic.test.ts :72, :884-888, :955 and :961.
- parcel-routes.security.test.ts ROUTES, TRACKED and the Proxy.
- parcel-tool-gate.logic.test.ts.
- The rule-lists row.

I found no count or position pin the table misses. The only generated file that moves and is not covered is the one in integration#1.

## Generator order (duty 3)

Steps 1 to 10 are in a workable order (read each script's header):
- descriptors before goldens, because the golden fingerprint covers the descriptor, the content and the schema file;
- src-sql ledger before consumer registry before Spec 55 target-files;
- seed hand edit before the report-fields sha;
- Spec 135 hand edit before the handbook;
- rule-lists.json edit before the page.

Beyond integration#1, the other files the generators write (src/lib/surfaces/generated/*, via generate-surface-registry.mjs:1497-1547) depend on the schema only and do not move.

## DB schedule and commit shape (duty 5)

Steps run in the stated order, with these flags:
- A fold edit of a seed description or bound forces a new rehearsal, because the migration must match byte for byte.
- C1 cannot pass the commit gate without the queue claim in integration#3.

## Items I checked and found correct (no finding)
1. Seed key-set pins: control-panel.logic.test.ts :72, :884-888 and :955-961 are re-pinned as the plan says.
2. logic-var-admin-declarations.logic.test.ts:61-119 and :239. Each new key has a group or `hidden: internal`, a known label and a consumer.
3. step-conformance.infra.test.ts:1040, :1119 and :1606. I checked the word-boundary needles. No manifest slug or compute file matches a word of "CONSUMED by the house-details entry library". The registry must be regenerated, as the plan says.
4. variable-effect gate (scripts/analysis/gates/variable-effect.mjs): a whole-word read in src/lib/parcels counts as live code. No badge entry is needed if the keys are spelled out.
5. closed-bounds.mjs, variables.cjs and gate-estate-literals.infra.test.ts:97. They use closed lists or prefixes (`gate_`, `tooling_`); `house_details_` matches none.
6. config-loader.js:63 (every seed default, nothing pins the key count) and control-panel.ts:351.
7. Zero-width seed bounds (min equals max) have many precedents (user_lot_size_entry_enabled, gate_*).
8. layer3-catalogue.logic.test.ts PINNED_SHA and catalogue.js seedShas do not cover the seed.
9. admin-step-registration.logic.test.ts:193, migration-339 (:55), parcel-lot-view :167, report-neighbours :309, the enrich_centreline prefix filters and the admin-placements and admin-media group filters.
10. The programme-items ratchet: the unclassified count stays 0 and `--check` never writes it (but see integration#1).
11. Registry generator (scripts/generate-logic-vars-docs.mjs): a key in both the seed and a migration is a seed row, so the "migration-only" count does not move. The last line reads "Generated from 1116 seed vars".
12. report-fields.mjs: it writes only the seed sha lines.
13. consumer-registry.mjs buildSrcTableRows: rows are per (read column, step writer). The lot-form.ts precedent gives exactly parcels.id and parcels.parcel_id from parcels, so "exactly two new rows" is right.
14. src-sql-ledger.logic.test.ts :237 and :383, and the catalog-membership arm. parcel_owner_inputs is already on the uncatalogued list.
15. parcel-tool-meter T13, api.infra.test.ts:707-720 (a walk over all route files, envelope only), admin-report-preview-live.logic.test.ts:806-811, non-null-assertion-comment, scope-fence.logic.test.ts and product-scope-pins.infra.test.ts.
16. surface-registry.infra.test.ts: unique refs, features.json F02, contracts have consumers, no dangling contract_ref, and the review queue has one card per entry.
17. auth-class-parity.infra.test.ts (P-1 to P-4). A declared check, a class equal to classifyRoute for `/api/parcels/...`, and no exception row.
18. register-locks-resolve.infra.test.ts: a RULED lock outside src/tests/surfaces is allowed.
19. rule-lists-table.logic.test.ts:102-111 and `EXPECTED_UNROUTED`. The plan's pin 9 is right.
20. The tableLaunchErrors form of check-lane-close.mjs (:1231): a staged rule table must be named on the Files line, and it is.
21. error-class-409.logic.test.ts reads two named admin contracts.
22. system-map.infra.test.ts: map rows derive from declared Target Files only. The Spec 55 `consumers:` line has no backticks and is not in the map.
23. contract-binding.logic.test.ts:49 (the non_display_keys pin): the new form goldens add no new non-text prop key.
24. FormBinding.formTree. I recomputed the 19 content keys (3 labels, 1 placeholder, 3 options, 1 submit, 7 errors, 4 states).
25. surface-goldens.ts buildGoldens. Manifest order and the six web states are right.
26. render-smoke (:78 17), surface-conformance :482 [19, 8, 37] and api.infra.test.ts:571 are unaffected.
27. emit-mobile-surfaces.mjs: web only emits nothing.
28. mcfront-proof copies the live tree and runs the gate.
29. Migration mechanics: validate-migrations.sh needs UP and DOWN markers and a comment-only DOWN; there is no number-gap check; migrate-only.logic.test.ts is a fixture applied-map.
30. docs/reference field inventory (RF-11, seed sha line only).
31. Spec 126, 135 and 136: the spec-split size caps exist only for 132 and 133 (the generated_size_caps in 122_split_manifest.json), so no cap applies.
32. Migration 342 constraints match the plan: footprint value_num > 0, storeys value_num * 2 = trunc(value_num * 2), basement words, uq_parcel_owner_inputs_active, entered_at default NOW(), source default 'user'.
33. read-stored.ts RECORD_INPUT_SQL (:93-103) and ownerInputOf (:201-235), and report-record.ts ensureLotRecord (:196, trigger 'owner_input', never throws), match plan 3.4, 3.11 and 3.1.
34. The parcel-routes.security.test.ts mock layout. Insertion before the general `/FROM logic_variables/` branch at :100 is correct, and the pool and transaction branches do not collide (`/FROM parcels p/` does not match `FROM parcel_owner_inputs`).
35. Contract descriptor errors.classes (401,403,400,404,409,429,500) match the sibling; the check forms come from contract_parcels_tracked_favourite.
36. converted-surfaces.json: expected_count at :5 and converted at :7.
37. Next free ids: FE-73 and the register parser rule that Next free id equals the row count plus one.
38. Task-556's note matches plan 3.12 except for the gaps in integration#4.
39. The pin-tests route (scripts/hooks/pin-tests.mjs) selects surface-validate, contract-binding and render-smoke on staged scripts/surfaces/ or Spec 135 paths. All three are covered by the plan or green.
40. The five seed keys are not read by any step or runner. step-validate's whole-registry selection (REGISTRY_INPUT_PREFIXES) fires on a staged seed, as before.
41. migration-338, 341 and 306 tests read their own keys only.

## Unverified
- Whether the lane or the orchestrator edits .cursor/MCFRONTEND-QUEUE.md (card line 41 against :332). It needs a plan statement (integration#3).
- Whether a prior lane's `--write` of the groups generator moved programme-items.json and was reverted. I did not run the write form (integration#1).
- tests/surfaces files not on the plan list that read only fixtures or goldens (report-*, web-landing, site-footer, search-*): not opened one by one. None loops the seed or the converted set.
- The exact text and bounds of the new seed entries, the census entry shapes (the two new descriptors' check lists and evidence), and the 94.76, 9.29 and 928.94 conversion values are the plan's own; I read code and tests, not the mock lines.
- The database-side tests (part g and the 23505 race) are not runnable by me; I checked only their wiring and the migration 342 constraints.
- Whether pre-commit `vitest related` on the new route files pulls in the lot-size route test through the shared imports. It would be green if it did, because nothing it reads changes.
