Seat: reality-check
Head: ff5341f8484c3944b81dba2e54fda6f0b9c4641e
Plan: task-569 at ff5341f8484c3944b81dba2e54fda6f0b9c4641e (PLAN-569-v2)

Method. Read the plan text in full, then read at the head the code it cites: pictures.ts, report-record.ts, report-page.ts, lookup-flow.ts, tracked.ts, the tracked route, the admin media routes, the placements preview and list, report-schema.mjs RS-1 and RS-8, seed-report-v2.mjs, ad-contract.json, report-images.json, report-page.json, the two admin content files, the pin tests and the migration list. I also grepped the v32 mock and its field table, and the gallery fixture. I ran no database, test or generator command, so every statement about real stored rows is UNVERIFIED. I could not read stored rows. All data findings come from code, migrations and fixtures. The card shows no field, which matches plan section 10: the saved-concept heart is not a row in FIELD-TABLE-v32.md, and the plan draws nothing.

### reality-check#1 HIGH: The served check can refuse a concept the user is looking at. The report path computes a page for a lot with no current stored record. The PATCH uses compute:false and answers 404 "Lot report not stored" for that lot. The user cannot tell this from "not tracked".
- src/lib/parcels/report-record.ts:147-159: with compute false, a stale or missing record returns NOTHING. With compute true the same lot is computed and its concepts shown.
- src/lib/parcels/report-page.ts:45-55: out_of_date and not_stored both give null. A settings change makes every stored record out_of_date. That includes the lot-size edge settings that select concepts (pictures.ts:123).
- src/app/api/parcels/lookup/route.ts:140: the lookup writes its record only if the meter answers counted, already_counted or unmetered. Otherwise the record is 'skipped', and a failed write is not retried. src/lib/parcels/lookup-flow.ts:163-175 shows the user concepts from the computed facts either way.
- Plan 3.3(c) and 3.4 turn this case into notFound('Lot report not stored'). The phone cannot tell it from 'Lot not tracked' (route.ts:150-152). Per plan 3.5 the user sees only failed on the heart, with nothing saved. It repeats on every press until the lot is looked up again and a record lands.
- T1 covers "no current stored record" with one arm. It does not separate a stale record from a missing one.
Change asked: Give the 'no_record' outcome its own retryable status and code (not the "Lot not tracked" 404). State in the plan what the user sees (the heart failed state) and that task-568 must reopen the lookup. Add T1 arms for out_of_date and for a record write that failed or was skipped. Say in the plan that this is the known wrong-refusal case.

### reality-check#2 MED: The claim "a concept is accepted exactly when the report would offer it" (plan 3.4) is false in both directions. The unsigned selection over-accepts.
- Concepts that fail signing are dropped from the report (pictures.ts:289-290), but pickConcepts has no signer, so the PATCH accepts them. If the signer fails entirely the user sees no concepts, yet any selected id passes.
- The picture facts are built for every option id (pictures.ts:62-67, project.ts:896). The check therefore also accepts a concept of an option the page hides or locks. The renovation options o9 to o13 take their storeys from owner-entered house details (project.ts:895), and a null storeys value still matches rule sets that name no storeys.
- The cost is low. Only a forged or stale request reaches it, and the phone compares against concepts[favourite] anyway (plan section 8, task-568).
Change asked: Reword plan 3.4 and the T2 text to say "selected for that lot's stored facts, signing not checked". Add one T2 arm that fixes the hidden-option behaviour as intended. Either also require that the option is shown, or state that it is not.

### reality-check#3 MED: One lot's concept set does change between visits, and the stored id moves between two different user-visible states by cause. The plan does not map cause to state.
- The concept set depends on live lot facts: is_corner_lot, lot_size_sqm and frontage (pictures.ts:62-67), the five edge settings (:123, :186-188) and owner-entered storeys for o9 to o13 (project.ts:895). It also depends on the admin rows (PICTURES_SQL, :119).
- The admin media routes cannot edit a row. src/app/api/admin/media/route.ts:180 is INSERT only, and [asset_id]/route.ts has DELETE only. The unique index media_assets_report_order in migration 341 (scenario_key, rule, role, position) means a re-upload at the same place is delete, then insert under a new asset_id.
- So an admin re-upload fires ON DELETE SET NULL. The user sees "no concept saved" with the option heart still on. That is mock state 1, not state 3.
- Mock state 3 ("saved but no longer offered") arises only when facts, edges or rule sets change. The list does no served check (plan 3.3(b) sends the stored id), so the phone gets an id that is absent from concepts[favourite]. The id stays in the column, invisible, until an option heart write clears it.
- The web heart form never sends a concept (plan 3.3(a)), and any write that omits the concept clears it. A web heart write on the same option therefore wipes a concept saved on the phone.
Change asked: Add a dated line to plan 3.3 and section 8 naming both routes: re-upload gives state 1, fact change gives state 3. Add a T7 or T8 case that the phone ignores a list concept absent from the page's concepts. Say in the plan that the web option-heart write clears the saved concept, and keep that as the ruled behaviour.

### reality-check#4 MED: The four mock states, walked through the planned write, read and list shapes.
- State 1, no concept saved: the list sends concept:null for the lot. The PATCH body omits the concept or sends null, with no served check, and answers 200 { parcel_id, favourite, concept:null }. The phone cache holds concept null.
- State 2, concept saved: the PATCH body is { parcel_id, favourite:'o1', concept:<uuid> }. It runs gate(), then conceptServed, then the UPDATE. It answers 200 with the concept echoed. The echo check compares the sent concept with the returned one (plan 3.5). The list then carries the same id.
- State 3, saved concept no longer offered: nothing on the server notices. The list still sends the id (see #3). The phone only learns it from the page's concepts, which is task-568's work. An id with a null favourite is never sent (plan 3.3(b)).
- State 4, signed out: gate() answers 401 or 403 before any body or record read (route.ts:40-48, per plan). useConceptHeart returns null when the lot is not tracked, so nothing is drawn. The list and the report need a session too.
- For the other three states the user keeps the option favourite and the report still opens. The user can end up on the saved option with no concept showing until the page sends concepts.
- Both the stored read and the picture selection in the PATCH use unmetered stored-record reads. A concept PATCH runs readCustomerRecord (neighbours, bylaws and house reads, report-page.ts:62-68) before it knows the lot is tracked. That ordering is heavier than needed.
Change asked: Do the cheap ownership check before the record read. Either check that the lot is tracked first, or run the served check only when the favourite row exists. Copy the four states and what the phone receives into plan section 8, so task-568 inherits them.

### reality-check#5 LOW: Concept rows exist only for options that resolve a picture key, so the saved concept is not available on every option. No real row was read.
- The picture key (the concept's place) is resolved by mainKeyOf (pictures.ts:93-102). That gives o1, o2, o7 and o9 to o13 (fixed keys). o3, o4 and o8 get one only when the stored roof word is known, and roofOf defaults to null (pictures.ts:62). o5 and o6 pick by suite storeys and resolve none. report-images.json lists the keys.
- The v32 field table shows 3D concepts on option-1 only (FIELD-TABLE-v32.md:11; "not on this option" at :22, :33, :44 and so on). The gallery fixture holds concepts for o1 and o2 only. The plan's T9 inserts its own concept row.
- Whether dev holds any concept rows, or has migration 341 applied, I could not read. The plan's section 10 expectation (reality check "may read, read only, whether media_assets holds concept rows") is therefore unmet by this seat.
Change asked: State in the plan which options can hold a concept (the keys above). Have the lane or orchestrator confirm one read-only count of role 'concept' rows per scenario_key before the rehearsal. Without one, the served check has nothing to accept on real data.

### reality-check#6 MED: The four ad kinds are not in the v32 mock, and the declared fields are one per report while the text says "beneath each option".
- grep of report-phone-v32.html finds only "Sample Land Surveyors" under the Sponsored label (13 hits) and no other kind. The four kinds come from RR-1286 and the unaccepted v33 (plan line 21).
- seed-report-v2.mjs:535-537 (the generator) makes one ui.ad_slots.<slot> text field per contract slot. ui.ad_slots.ad_position_1 is therefore one field per report, while the mock's field table has the ad slot 4 times under each option (FIELD-TABLE-v32.md:19, :30, :41 and so on). The placements text "beneath the option, position N" and the admin label "Beneath each option" cannot be carried by a single per-report text value. Task-560 inherits that gap.
Change asked: Note in the plan that position_kinds and the position text come from RR-1286, not the signed mock. Note that the per-option placement of a per-report field is task-560's open choice, and record it as one dated line in plan 3.6.

### reality-check#7 MED: The admin picker gets four near-identical choices, and the preview shows raw codes.
- The plan's labels (3.7) are "Beneath each option, position 1" to "position 4". They sit beside "After the scenario cards", "In the renovation section" and "Beside one scenario card" (admin_placements.content.json:3-5, admin_offers.content.json:3-5). The kind is deliberately not named.
- An admin cannot tell position 1 from position 2. The label also says nothing about "not shown yet". The help text still says "Where the ad shows in the report" (admin_placements.content.json:6).
- Until migration 350 is applied on dev, saving an offer on a new key meets the offers foreign key and gives the sanitised 500 (plan 7 item 4). After it is applied the offer saves but never serves.
- The preview page prints "The renderer refused this preview: RR-SLOT ad_position_1: not drawn on the report yet" (page.tsx:35 prints e.message). Its offer nav prints the raw key, "advertiser: ad_position_1" (page.tsx:46). This is jargon in an admin page.
Change asked: Add "(not shown yet)" to all eight new labels, or give the list a one-line gloss. Make the 3.8 refusal text plain words, for example "This position is not drawn on the report yet", without the RR-SLOT prefix.

### reality-check#8 LOW: The plan's own numbers hold on the files read, but two of them depend on landing order.
- Step reports: ls migrations gives 328 files at the head. 29 reports print "migrations count=328" and 13 older ones print 316. Adding two files gives 330. migrations 345 and 346 are claimed (~/Buildo-scratch/ids/mig-345, mig-346) by task-546 and task-543, with no files yet. If either folds first, the refresh measures 331 or 332, not 330, and the two cards touch the same 29 files. The plan says to keep the generator's measured value and says nothing about the count itself.
- String pin: src/tests/surfaces/surface-validate.logic.test.ts:115 and surface-conformance.logic.test.ts:348 both pin 734. sbindArm counts Object.keys(content) per converted surface (screen-checks.mjs:391), and the plan adds four keys to each of two content files, so 742 is arithmetically right. sbindArm also flags any unused key as an orphan (screen-checks.mjs:404), so each new option key must be read out of the enum. The plan expects that.
- Size table: the expected column sums to 142,500 and the high column to 225,500, matching the plan. The stop of 250,000 is not reached unless row 52 moves.
Change asked: Replace "328 to 330" and "734 to 742" in the plan text with "measured at C1 and C2; expected 330 and 742 if no sibling card lands first". Name task-543 and task-546 as the order risk.

### reality-check#9 NIT: Clean checks.
- Declared but unbound fields: detail_footer appears 0 times in scripts/surfaces/_schema/report-page.json (grep count 0). RS-8 (report-schema.mjs:417-439) checks only the disclosure, max_slots and duplicate keys per placement. RS-1 (:258) checks that an ad_slot member is a contract slot. The four new slots therefore raise no RS finding.
- The schema reference will gain four ui.ad_slots rows named "Sponsored slot (ad position N)" with source ad_slot:ad_position_N. The ad_slot count in docs/reference/maxbld-report-v2-schema.md line 15 moves from 4 to 8 in the same file, which the plan covers.
- Goldens: buildTree takes only keys present in the response (core.ts:255-266), and no response fixture carries a position field. The report goldens therefore only restamp. The preview base response has none of the new fields, so the refusal in plan 3.8 is needed. preview.ts:32-41 would otherwise throw a plain Error that page.tsx:33-34 rethrows, so the plan's fix is correct. AD_FIELDS in preview.ts picks up the new slots automatically.
- Cascade: media_assets delete is plain (no RESTRICT handler on the concept row except its blueprints, which the route removes first), so ON DELETE SET NULL on the lot row is safe. The plan's new FK does not block an admin delete.
- The data switch MAXBLD_REPORT_DATA_LIVE is true (maxbld-web.ts:30 per plan). Concept selection in the report and in the PATCH shares one selection code path (pictures.ts:181-209 extracted), so the same facts give the same set.

UNVERIFIED
Whether dev holds any role 'concept' rows, and which scenario_keys they sit under (no database read allowed).
Whether migration 341 is applied on dev or on the test stack.
Whether the phone's writeFavourite treats a 404 differently from other non-200 codes, and what the heart failed state shows. The plan only says it throws.
Whether the web option-heart form can re-post the same favourite (which would wipe a phone-saved concept) or only toggles.
Whether usedKeys (screen-checks.mjs:306) expands the new option keys from the contract enum for both admin surfaces, so no orphan finding appears. This follows the plan's claim, not a run.
Which mock version is the approved one. v33 exists but is unaccepted, and the four kind ids are not in v32.
Whether task-543 or task-546 folds before this card (the effect on the 330 count).