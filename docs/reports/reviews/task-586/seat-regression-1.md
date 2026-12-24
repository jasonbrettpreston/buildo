Seat-Regression-R3, plan review of task-586 (intent preservation). Read-only. Nothing was run. Code facts are cited at the worktree head dba49d228. The plan's own text is cited P:<line> from `backlog task view task-586 --plain`.

### regression#1 HIGH: the per-form build sends a section for a roof form on lots where roofArmOf deliberately refuses to pick a form (no word, two words, unknown word, pitched B), which is a silent guess where the engine fails closed
Evidence:
- src/lib/report-projection/project.ts:218 "word, two words or an unknown word gives none and plain (fail closed, never a guess)."
- src/lib/report-projection/project.ts:226 "if (words.length !== 1) return ROOF_NONE;"
- Commit b372fd220 "feat(126_maxbld_surface_standard): MF-119 C1a, the roof and title flags of Options 3 and 4 from the stored headline word". Its message says "pitched B no fitted figures and a pitched title (RR-0741 (a)); no key, no row, null flags, no word, two words or an unknown word gives none and plain."
- RR-0741 was quoted in the task-132 review records only for its reading, not as a code fact. RR-0741 "a now and c later". Its asked option (b) was "Show fitted figures from the first roof anyway"; (a) was chosen, (c) was deferred. The task-132 grounder rejected a flat fallback for pitched B ("blanking the flat arm there is the ruled behaviour").
- P:137 "shown is roofArms[id].fit (:712-715)."
- P:138-144 "stored: true when the row of boundFieldOf(id, 'row.footprint') or boundFieldOf(id, 'row.footprint_pitched') (:367) is computed."
- P:117 RF-5 only excludes hidden options. A shown o3 or o4 with arm none still gets a member.
- Fitted rows are stored per form, independent of the headline word. So a lot with a missing or doubled headline word, or a pitched B headline, gets `shown: none` and both forms `stored: true`. Each form's section then shows real fitted figures. Today that lot shows plain title and "Not yet available".

The plan keeps the arm calculation but drops the fail-closed rule for the forms. RR-1326 "they can build either in all cases" (counts.ts:6) supports offering both forms in the chip count. It does not rule on showing figures for a form the headline refused.

Change the plan to: (a) build a form's member only when `roofArmOf(...)` returned a non-none arm, so that one of the forms is the shown form. For arm none (missing, doubled or unknown word, row not computed), send no roof_forms member for that option. (b) For pitched B (fit none, title pitched), the flat form must not carry fitted figures, because RR-0741 option (b) is the ruled-out one. Either send `stored:false` with null section for both forms on fit none, or get an explicit operator ruling first. (c) Add RF tests on a lot with no word, a lot with two words, and a pitched B lot, asserting no section for either form. (d) Remove the claim at P:92 and P:138 that stored alone decides the form.

### regression#2 HIGH: the per-form copy carries the shown form's concepts and sides, so the other roof form's section would show the wrong roof's concept gallery and From-the-side picture
Evidence:
- src/lib/parcels/lookup-flow.ts:181 "const page = pageResponse === null ? null : mobilePageView(concepts === null && sides === null ? pageResponse : { ...pageResponse, ...(concepts !== null ? { concepts } : {}), ...(sides !== null ? { sides } : {}) });"
- P:159 "carries the same concepts and sides as :181."
- P:249 puts "Concept and side pictures per form" under Not built.
- Commit 0c7018f35 "feat(126_maxbld_surface_standard): task-525 C2, the concept gallery and See blueprint on the server: the concepts key, the gallery parts". buildPage turns the concepts and sides keys into gallery and side parts.
- Both are chosen from the shown arm's main key (pictures.ts:250 and :287 loop keyOf and sideOf, one key per option).

The "pitched" section built from the copy would carry gallery and side parts chosen for the flat roof, with the flat form's storey labels. A user sees a picture of a roof form the section is not about. The plan says per-form concept and side pictures are not built, yet it keeps them in the copy.

Change the plan to: build the form copies WITHOUT concepts and sides, so the gallery, See blueprint and From-the-side parts drop by the existing fe.41 rule. Add a test (RF-10) asserting that the non-shown form's section holds no gallery part and no side part on a lot where the shown form has both. State this in the Design section 4 text at P:159.

### regression#3 HIGH: sections of the other form carry the shown form's by-law required values, so a pitched or flat form can show the other form's limit
Evidence:
- src/lib/report-projection/project.ts:717 "const roofFor = (section: string, own: string | null): string | null => (ROOF_OPTIONS.includes(section) ? roofArms[section]?.roof ?? null : own);"
- src/lib/report-projection/project.ts:736 "const r = bylawRowOf(input.bylaws, b.building_type, b.source.member, roofFor(b.section, b.roof ?? null));"
- Commit b372fd220 says "The by-law list and Sides of a roof option read the title arm's roof form; a plain title sends no list."
- The P:142 per-form recompute covers only bindings whose field equals sizeFieldOf. The by-law required value bindings of the option (the value rows read through roofFor) are not recomputed.
- P:248 and P:249 name only the by-law LIST and unit area as owed later. The values inside the section are not named.

A flipped-flags copy gives a pitched title and pitched size beside the flat roof's by-law limits. The by-law reading differs by roof form.

Change the plan to: either recompute bylaw_results bindings and the response.bylaws list per form (roofFor with the form's roof) in the same helper, or drop those parts from the other form's section by deleting their values from the copy. Add a test (RF-11) with a lot whose by-law rows differ by roof form. State the choice in Design 1.

### regression#4 HIGH: the extra picture keys do not fit readAndSign, which keys everything by option and facts[option]; one bad entry loses every picture, concept and side of the lot
Evidence:
- src/lib/report-projection/pictures.ts:287 "const f = facts[option] as PictureFacts;" Line 251 has the same cast in pickConcepts, so both loops share the one-key-per-option structure.
- src/lib/report-projection/pictures.ts:351 "out[c.option] = image;"
- src/lib/report-projection/pictures.ts:408 "return await Promise.race([readAndSign(db, facts, signer, opts, keyOf, sideOf, limits.signed_url_ttl_seconds, limits.storage_timeout_ms), deadline]);". Its catch gives NO_PICTURES for everything, so concepts and sides go too.
- P:150-151 "adds, for each option with forms, the main key mainKeyOf(option, {...facts, roof: form.roof}) ... into the same select, sign batch and deadline."

The plan's per-form keys have no entry in `facts` under a distinct id. Three consequences:
- With a synthetic id the cast at :287 gets undefined and `f.storeys` throws, which loses ALL pictures for the lot.
- With the option id they collide with the shown picture at :351.
- Reusing `facts[option]` gives the shown arm's storeys to the other form's selection (the task-485 rule: the picture and the count the page states read one stored value).
- pickConcepts (:250) loops the same keyOf, so a per-form key in it would also pull per-form concepts the plan excludes.

Change the plan to: give the per-form read its own map `formKeyOf[option][form]` with its own facts (the form's roof and storeys), selected by a separate chooseFrames call over rows already read. Never add a per-form key to keyOf or sideOf. Wrap the per-form selection and framing in its own try/catch so a failure gives `forms` empty, never NO_PICTURES. Add a test: a throw or an ImageSelectError on the other form's key leaves images, concepts and sides equal to today's.

### regression#5 MED: more paths in the one sign batch under the one deadline put today's pictures at risk
Evidence:
- src/lib/report-projection/pictures.ts:320 "if (paths.length === 0) return NO_PICTURES();"
- src/lib/report-projection/pictures.ts:408 (above): one deadline of storage_timeout_ms races the whole read and sign.
- src/lib/supabase/report-media-signer.ts:30 "const links = await createMediaStorage(client, timeoutMs).signMany(ok, ttlSeconds);". One batch, one timeout.
- P:150 and P:190 add up to 2 forms x 2 frames per roof option.

The deadline rejection discards the shown images, concepts and sides as well (fe.54 "Pictures never fail the page"). The deadline was a bound set when the batch held one picture per option. The plan adds paths and never measures the batch or the deadline.

Change the plan to: state the batch size before and after on a two-roof lot. Sign the extra form paths in the same call only if the plan shows the deadline holds. Otherwise run a second signer call under its own timeout, after the first has resolved, so a form-picture timeout can drop only `forms`. Either way keep `images`, `concepts` and `sides` intact when the form part fails. Add a test: the signer returns null or throws for the form paths only, and the page images are unchanged.

### regression#6 MED: the request-scoped copy must deep-copy values and flags. The cited precedent only copies the top level
Evidence:
- src/lib/parcels/lookup-flow.ts:181 (quoted above) is a shallow spread. `values`, `flags`, `hidden` and `not_evaluated` stay shared with `lot.response`.
- src/lib/parcels/lookup-flow.ts:162 "const lot = await readOrComputeLot(parcelRef, { compute: fast === undefined });" lot.response is the stored or computed object. Neighbouring code is written to leave it alone (comment at :172-174 says lot.response, the stored record and the pending record are never mutated).
- P:159 "build one request-scoped copy of the page response. The copy merges every option's values and flags for that form".

Merging into `copy.values` or `copy.flags` as spread mutates the shared objects. That would flip the roof flags in lot.response, which is then reused (page building for the second form, tracked reads, the record writer path). Also, "merges ... values" must overwrite OR delete the size keys. If the other form's size row is not computed, an inherited key from the shown form would show the shown form's size under the other form's title. P:144 covers a not-stored form only; a stored footprint with a missing size row is not covered.

Change the plan to: build the copy as `{...pageResponse, values: {...values}, flags: {...flags}}` with each form's size keys explicitly set or deleted. Add a test: after the lookup, `lot.response.flags` and `values` are deep-equal to a snapshot taken before; and a stored form with an uncomputed size row has no size values.

### regression#7 MED: the per-form size reads gfa_flat_m2 or gfa_pitched_m2, but the page's one size is the headline (gfa_max_m2) value. The sizes need not agree
Evidence:
- src/lib/report-projection/project.ts:218 and P:115 "The size comes from gfa_flat_m2 or gfa_pitched_m2".
- The pairing key (scripts/seeds/bylaw/layer3-catalogue.json, headline_pairing candidates) names three candidates: gfa_flat_m2, gfa_pitched_a_m2 and gfa_pitched_b_m2. The pitched form's headline size can be pitched B, which is not gfa_pitched_m2.
- P:147 "footprint_fit_pitched_m2 refuses unless gfa_pitched_m2 equals pitched A". It covers the fitted rows only, not the headline's size.
- The most_space flag is computed from the shown size (project.ts "sized" block). It stays "on the shown form" at P:241.

On a pitched B headline lot, toggling to pitched shows pitched A's size, smaller than the "max" headline the page claims. The plan has no test for a case where the two disagree.

Change the plan to: add RF-3b with a lot whose headline is the other candidate. State in the plan which size the other form's section shows and how the title and size line read. If pitched B is excluded (finding 1), say so here.

### regression#8 LOW: the extra builds, signing and payload also run for refused and fast requests, and the phone strips the key
Evidence:
- src/app/api/parcels/lookup/route.ts:132 "const m = await withTransaction((client) => openReport(client, ctx.uid, ref));" The meter and refusal run AFTER runLookupFlow. So the extra builds and signing already happen for a not-entitled or limit-reached user, as the shown picture's signing does today.
- P:93 says the 403 body has no key. That is true: links are signed but never delivered, so there is no leak. Cost only.
- mobile/src/lib/schemas.ts:469 and :488 ReportPageViewSchema is plain, so the phone strips the key until task-575. P:190 puts about 71 KB on a 118 KB view.
- P:164 sends the key on the fast read, which exists to be fast (lookup-flow.ts:182 scenes precedent).

Change the plan to: state that signing and building happen before the meter for refused users (the same as today), and correct P:93 to say "no body", not "no signing". Consider leaving the key off the fast read until the phone reads it. Record the payload as an owed cost on task-575.

### regression#9 LOW: catching a form build's throw retires the core's "never a half page" rule for this key
Evidence:
- src/lib/parcels/report-page.ts, mobilePageView comment: "The core checks the tree and the view and throws on any problem (fail closed: the route's catch makes it a 500, never a half page)."
- P:163 "A throw in a copy build is caught: logError('[lookup-flow]', err, { parcel }) and the option's member is dropped."
- lookup-flow.ts:217 "const body = ConsumerParcelLookupResponseSchema.parse(response);" stays strict and throws to a 500 for any key the strict schema rejects.

This is a knowing departure for an additive key, and it is acceptable because the flipped flags can produce parts the original build never saw. The plan should say so, and log with a distinct stage so a defect in the flip logic is visible.

Change the plan to: record the departure in Design 4. Use `logError` with a stage name and the option and form, and add a test asserting the page still serves with that member absent.

### regression#10 LOW: extracting catalogueText must keep the loop's gates outside the helper
Evidence:
- src/lib/report-projection/project.ts:219-226 plus the loop: the number branch is reached only after `shownPermitted.has(b.section)`, `r.status === COMPUTED`, the `implausible` skip for lot-measure parcel columns (task-74, RR-0612 2a) and the null-formatting skip. The text branch reads `weakestConfidence(r)` only for a computed row of a shown option.
- P:135 "Extract the catalogue text and number branches of the binding loop (:782-802) into one pure helper, catalogueText(binding, row). The loop calls it; its output is unchanged".

The plan's protection is "the existing read tests". The per-form caller uses the helper with a form's row, so it must apply the same gates (shown option, row computed) itself, or a hidden or not-evaluated option's other form gets values.

Change the plan to: state that the helper receives only an already gated computed row and returns undefined (no key) on a null number or empty text, and that the per-form caller applies `shownPermitted` and `COMPUTED` itself. Add a test with a not-evaluated and a hidden o3 asserting no member and no values.

### regression#11 NIT: strict-schema loosening and the lifted const
Evidence:
- src/app/api/parcels/lookup/types.ts:226 "scenes: z.record(z.string(), z.object({ corner: z.boolean(), lane: z.boolean(), storeys: z.number().int().nullable(), roof: z.string().nullable() }).strict()).optional()," The page view schema is strict at every level and commit 6d438846e (MF-48 Stage B) introduced it as the Tier-3 leak guard.
- The plan keeps strict at each nested level and adds one optional key (P:167-168), which preserves the guard.

No finding on the guard itself. The plan should also list mobile/__tests__/schemas.test.ts and src/tests/report-categories.logic.test.ts (both import ReportPageViewSchema) in its readers block.

Change the plan to: add those two test files to the Tests E3 listed.

regression: 11 findings (4 HIGH, 2 MED, 4 LOW, 1 NIT; finding 11 is a no-defect note).

UNVERIFIED:
- Whether the flat fitted rows are in fact computed (not refused) on a pitched B lot. I read the pairing key, RR-0741 and the task-132 grounder text, not the evaluator's row output (the output of increment5-fitted-pitched.logic.test.ts). Finding 1 depends on this for the pitched B part only. The no-word and two-word parts do not.
- The exact parts a buildPage run drops when the concepts and sides keys are absent for the flipped copy. Finding 2 rests on the core's gallery parts from commit 0c7018f35, which I did not re-read in core.ts.
- Whether the by-law value rows (finding 3) actually differ by roof form in the stored by-law rows. I read the code path only.
- The signer batch size limit and the value of media_storage_timeout_ms in production. I did not find a stored value in code.
- Full text of seat records task-132/seat-regression-1 to -3 beyond the grep hit, and the review folders for task-574, task-557, task-565 and task-485 (only the folder listing and one grep).
- MORNING-DECISIONS.md RR-1326 text was cited from counts.ts:6, not read at source.