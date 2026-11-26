# Review context for task-71 (LS.1) written 2026-11-26 by backlog-brief.mjs (round 3)

## Task
task-71 McWeb card 6, web checkout: Stripe ids saveable in admin, operator values, test-mode drill
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCWEB71 · labels: 1-2, plan:LS.1, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:RH, comp:GO, comp:ID, comp:STO, comp:AV3, comp:HS, McWeb

## Description
Full title: LS.1 MF-47 web checkout: branch built (migration 322 job built); needs the operator Stripe price ids and portal id, the DB job rehearsal and typed GO, and the owner-y push (protected paths)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day operator time

Plan text at the snapshot: queue status BUILT (heading LATER); to do: operator Stripe price ids and portal id, DB job rehearsal, typed GO, owner-y push
landingPush: launch (see PUSHES.md)
slicePart: launch: billing
planNote: integrate: status queue status BUILT (heading LATER); to do: operator Stripe price ids and portal id, DB job rehearsal, typed GO, owner-y push (LS-F: origin:.cursor/MCFRONTEND-QUEUE.md:333 "Status: BUILT")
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
Planner: Cairn-Plan-71
Plan id: PLAN-71-v2 (replaces v1; folds RR-0529)

Card task-71, McWeb card 6 of 8 (web checkout; absorbs task-72). Planned read-only against the board ~/Buildo-wt-board at 832456c3d. `git diff --stat 71e04df3b 832456c3d` over every file cited below printed nothing, so no cited line has moved since v1. Domain mode: Cross-Domain (admin page and its API route). Provider: claude (money and admin). No migration and no DB job in this card.

1. RULES QUOTED (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)
- RR-0529 MD:2733-2736, operator, verbatim (MD:2734): "\"1a 2a 3a 4a\",". Read there as A on all four: (1) text boxes for the two plan price ids and the portal id on the existing settings card, his yes also approving one new "text box" kind of setting; (2) the price-to-product map saved by the page in the same save as the price id; (3) the card closes on the manual Stripe test-mode drill, the automated drill stays with the nightly tests; (4) task-71 is retitled.
- RR-0501 MD:2608: McWeb card 6 is checkout (71 + 72); "for McWeb also need to include wiring here".
- RR-0498 item 4 MD:2593, "4. yes later": nightly tests later; checkout does not wait on them.
- MF-47 item 2, MD:266 and :271 ("approved as long as they are ocmplaint and you add the ruling if required"): the free-text admin control is its own row, MF-87 (.cursor/MCFRONTEND-QUEUE.md:682-686).
- Stripe ids given 2026-11-26 (~/Buildo-scratch/lanes-20261126/mcweb-71/STRIPE-IDS.md): :15 "These were made in teh sanbox.  YEs to the second product being basic."; :8 "Let's just stick with this we can change it later" (the prices as created); :12 plan switching on in the portal. The portal configuration id is not in hand; the new-portal preview with pause is for card 8.
- Spec 136 fe.11, fe.31 (existing components; a new kind is a ruling first: given by RR-0529 item 1), fe.47 (tunables are data), fe.50 (checkout is Stripe-hosted), fe.54, fe.56. Spec 08 section 11.3-11.4 (tests in the plan, red first, both directions).

2. FACTS FOUND
F1. The checkout code is landed. Branch mf47-checkout (10 commits on 827ea5acc, tip b63bb2fc4) is on the board as c3306ce57..f00f0c974; `git branch -r --contains f00f0c974` gives origin/wf1/mb-rulings. Queue row MF-47 (.cursor/MCFRONTEND-QUEUE.md:340): "landed on origin ... migration 322 DONE on dev 2026-11-16 13:04", marked unverified.
F2. Migration 322 records: ~/Buildo-scratch/dbjobs/MF47-322/dev/job.log is the dev run (RUN.md:5 names the target) and ends "c3 PASS: the post state matches" at 2026-11-16 13:04:28; its blocks refuse without the operator's typed go token (RUN.md:5), so the rehearsal and typed GO that MD:271 still asked for were met on dev. REHEARSAL.pass and rehearse.out (r-restore rc=0) are the rehearsal on the test stack (target 127.0.0.1:55322), which it restored to before 322; a read-only look at that stack on 2026-11-26 found the four keys back and the map as {} (322 was applied there again on 2026-11-25), so the stack's state is not the dev state. The dev rows are not re-checked against a database (section 7 step 1). RR-0529 item 4 retitles this card because its old title described work already done, which is why it no longer carries a DB job or a typed GO; nothing is claimed here about production, and checkout stays sandbox-only.
F3. Checkout and portal: src/lib/stripe/parcel-checkout.ts:177 and :271. Server actions: src/app/(maxbld)/parcel-tool/subscribe/actions.ts:26, :39; no page imports them (:9).
F4. Webhook: src/app/api/webhooks/stripe/route.ts. Signature on the raw body :352, 400 on failure :357; 1 MB cap :343-346; event-id dedup inside the transaction :370-381; trial rules :214-216, :258-260; plan write :489-523; a fault returns 500 so Stripe retries :559.
F5. The admin page cannot save a Stripe id. Zod allows a string of 1 to 64 characters (src/lib/admin/control-panel.ts:173-174) but applyConfigUpdate refuses every string that is not a declared closed-list value (:501-511). The page draws seed groups only (src/features/admin-controls/components/GlobalConfigCard.tsx:43, :149-175) and the Stripe keys are locked out of the seed (src/tests/migration-322-plan-checkout.infra.test.ts:84-86).
F6. The price-to-product map cannot be saved: Zod allows only number values in an object (control-panel.ts:174); the map holds text (src/lib/entitlements/index.ts:383-389). Checkout refuses a price without its map line (parcel-checkout.ts:153-155).
F7. Where each value is read: plan price ids, src/lib/stripe/parcel-plans.ts:12-13 and :19-29 (must start price_); portal id, parcel-checkout.ts:37 and :294-295 (must start bpc_; first caller comes with card 8); secret key, src/lib/stripe/client.ts:24; signing secret, webhooks/stripe/route.ts:88; return origin outside production, client.ts:199.
F8. The save route: verifyAdminAuth first and session only for PUT (src/app/api/admin/control-panel/configs/route.ts:78-80); audit before apply, keys only (:106-118); a throw gives 500 (:129-134). Rows load already: loadAllConfigs selects every row (control-panel.ts:358). The store already carries a string (useAdminControlsStore.ts:87-100).
F9. No runner for the Stripe drill: tests/e2e/scenarios.json:1162 is "waits"; the manual drill is docs/runbook/stripe_webhook_smoke.md section 2.
F10. The gate's McFrontend arm reads only paths on the frontend list of mcbylaws/protected-paths.json (scripts/surfaces/**, src/lib/surfaces/**, src/tests/surfaces/**, src/tests/fixtures/surfaces/**, src/components/surfaces/**, mobile/src/components/surfaces/**, mobile/src/vendor/rnr/**, mobile/components.json, src/app/(maxbld)/**, src/components/report/**; scripts/analysis/mcbylaws/cite-arms.mjs:176-177). No path of this card is on it. When it does fire, it reads the trailer McFrontend-Task (cite-parse.mjs:30) and only the newest prereg of that id from the parent tree (cite-arms.mjs:83-101, :154-157).
F11. The new-component check covers src/components/report/**, src/components/search/**, mobile/src/components/**, mobile/src/constants/report* (docs/reports/policy/policy-config.json:3-8). No file of this card is under them: no ledger row is needed.
F12. The scope check takes the first line of the card that starts with the word Files and a colon, splits on commas, and matches each entry as a path or a directory prefix (scripts/hooks/check-task-files.mjs:36; scripts/analysis/rule-lists.mjs:177-181). Always allowed without an entry: the task file, docs/reports/reviews/task-71/, docs/reports/lanes/ (check-task-files.mjs:69).
F13. The rule-list resolver, run on the line of section 8 (`node scripts/analysis/rule-lists.mjs resolve --files "..." --type build --letter 1-2`), answered with lists eng-all, surface-136, plan-protocol, inc-1-2, ms-1-2 and no error. With docs/runbook/stripe_webhook_smoke.md or docs/reports/red-evidence/MF-87/ on the line it refused ("matched by no row"), so neither is on it.
F14. Launch (scripts/analysis/backlog-lane.mjs:66-105): the task must be LATER or WAITS, its lists must resolve, and the plan evidence folder must be on the board. task-71 is LATER, type build, milestone m-2 "Increment 1·C Launch-shared parts [1-2]", dependencies []. Neither backlog-lane.mjs nor check-lane-close.mjs reads dependencies. task-72 is LATER, m-2, depends on TASK-71.
F15. Loose end, not this card: src/lib/db/generated/schema.ts has no plan_key or overage_cap (:3318-3327).

3. WHICH CARD, WHICH IDS
- task-71 carries this plan and the scope line; one lane. Every code commit carries `Task: task-71`.
- task-72 is absorbed: a dated note "absorbed into task-71 (RR-0501 MD:2608, RR-0529 MD:2733); no lane is launched for this card", the form of task-357's notes. Its status is not moved to a finished status by the lane (a finished status on a second card is checked as a close of its own, check-lane-close.mjs:4-5); it stays LATER and gets the label dead, as task-357 has (RR-0488, MD:2546-2549: an absorbed card is dead). The task-72 file is not on the Files line, so its note and label go in a docs-only commit made before the first code commit (the scope check skips a commit with no src, scripts, mobile or migrations file staged, check-task-files.mjs:49).
- Retitle task-71 first (RR-0529 item 4): "McWeb card 6, web checkout: Stripe ids saveable in admin, operator values, test-mode drill". The plan hash covers the title (check-lane-close.mjs:657), so the retitle comes before the plan evidence is written.
- Launch as the board stands: not refused for status, milestone, dependencies or rule lists (F13, F14). It is refused today for one reason only: docs/reports/reviews/task-71/ does not exist yet (the orchestrator's plan evidence, written after this plan is on the card).
- Row id for the work: MF-87. Work commits carry `McFrontend-Task: MF-87`; commit 0 lands prereg-MF-87-1.json alone (task "MF-87", the id the gate reads from the McFrontend-Task trailer, as prereg-MF-49-1.json did for task-313; rules RULED rows only: FE-11, FE-31, FE-54, since FE-47 and FE-56 are OWED rows and cannot be listed; zero by-law moves, because no by-law, cost or engine path is touched; totals copied from the newest prereg at build time, prereg-MF-49-1.json today; the round id is claimed by the lane at build time with mkdir ~/Buildo-scratch/ids/round-N for the next free N, never a number read from this plan: round-206 is lane BL-MCAPP271's) and the panel record is docs/reports/panels/MF-87.json. As planned the gate does not ask for either (F10); they are the card's acceptance lines 1 and 7 and they cover a generated file moving under a frontend path.
- MF-47 needs no new prereg: no commit carries its trailer and nothing under src/app/(maxbld)/ is edited. If a fix there proves necessary it is outside the scope line: stop and come back (it would need prereg-MF-47-2, since only the newest counts).

4. THE CHANGE, IN BUILD ORDER
Commit 0: prereg-MF-87-1.json alone.
C1. New data file src/lib/admin/text-settings.json: group label "MaxBLD Stripe"; three keys, each with an anchored pattern (the two price keys ^price_[A-Za-z0-9]{1,58}$, the portal key ^bpc_[A-Za-z0-9]{1,60}$, so no value passes at 65 characters or more, the Zod bound, even where Zod is bypassed) and, on the two price keys, "map_product": "parcel_tool". Reason for the file: the seed's kinds are closed (src/tests/control-panel.logic.test.ts:955-960) and the ids are locked out of the seed (F5). Approved by RR-0529 item 1.
C2. control-panel.ts: one pure exported function checkTextSetting(key, value) answers null or a reason for a key of the text file (the value is trimmed first; an empty value is the unset state, the migration's own convention; anything else must match the key's pattern), and a new error class ConfigValueRefusedError carries the key and the reason. A string is accepted when the key is a closed-list key and the value is in its list (unchanged), or the key is in the text file and checkTextSetting passes; the trimmed value is what is stored. Anything else is refused before any UPDATE: a text-key refusal throws ConfigValueRefusedError, the closed-list refusal keeps its plain Error and so stays a 500 as today. The Zod lower bound stays 1 for every key but the text keys: the string bound becomes min(0) and a refine on the update object refuses an empty string unless the key is in the text file, so an empty string on any other key is still a 400 at the schema. A text key whose row is missing (the row is read with SELECT ... FOR UPDATE inside the transaction) is refused with ConfigValueRefusedError, never a save that reports success and writes nothing.
C3. control-panel.ts, the map (RR-0529 item 2): in the same transaction, once per save after every id UPDATE of the payload. Before the first write the map row and the stored ids of the map_product keys are read with SELECT ... FOR UPDATE (a double click or a second tab queues behind the lock). The map is then rebuilt from the stored ids: each id this save replaced or cleared, and no key holds now, is removed; each id now stored is set to parcel_tool; the map row is UPDATEd. An old id with no map line (the first save, or an empty old id) is a no-op, never a refusal. Roll back with ConfigValueRefusedError in these cases only: the new id already maps to another product, Basic and Pro would hold the same id (parcel-plans.ts:41 treats that as ambiguous; checked after all the id writes of the payload, so swapping the two ids in one Save passes), or the map row itself is missing. Clearing an id removes its map line; the same save twice changes no row.
C4. configs/route.ts: after the Zod parse and before the audit write, the route runs checkTextSetting on every update of a text key and answers a refusal with 400 and the message "<key>: <reason>" (the reason names the expected form, for example a price id starts price_, and a product id prod_ is refused), with no audit row and no database work (the A3 shape, control-panel.api.infra.test.ts:339). The catch maps ConfigValueRefusedError (the second guard inside applyConfigUpdate and the map refusals of C3) to 400 with the same message form; every other throw, the closed-list refusal included, stays the fixed 500 "Failed to apply config changes" (control-panel.api.infra.test.ts:245 stays green). The audit row is unchanged, keys only as today (Spec 86:211 keeps its text on audit); no value is recorded, so a pasted secret can never reach it. The card shows the message through the existing toast (useUpdateConfigs.ts:22 and :49).
C5. GlobalConfigCard.tsx: GROUPS stays the seed's generated group list (control-panel.logic.test.ts:896-898 pins its keys to the seed). The text keys are in no GROUPS entry, so a branch inside the group loop (:142-195) could never reach them: the card draws a second section after the GROUPS map, driven by text-settings.json, with the same heading classes (:138). For each key of the file: when its row is loaded, a plain text input with aria-label the key, the key in capitals as the visible label with the row's description beside it as the closed-list branch does (:153-160), class min-h-11 (44px, Spec 86:201), the stored string as its value, calling the existing updateDraftLogicVar(key, null, text); when the row is not loaded, one line naming the key and saying its row is missing from this database (the group is not hidden, because a hidden group is a dead end at step 4). No new component file. ConfirmSyncModal.tsx (added to the Files line) shows the string jsonValue, old and new, for a row whose jsonValue is a string: today it shows only .value (ConfirmSyncModal.tsx:83-84), which is 0 for the stored row and a dash for the draft, so the operator would confirm a pasted id without seeing it. A stated limit: typing the stored text again still lists the key in the diff (the draft value is null against the stored 0, useAdminControlsStore.ts:99 and :213), and the save then writes no row.
C6. Docs: dated notes in Spec 86 (the text kind; and at its 400 versus 500 line, :209, that a refused text-setting value answers 400) and in Spec 20 section 2 (ids are saved in the admin page, group MaxBLD Stripe). The Target Files tables of both specs are not edited (the system map derives from them, generate-system-map.mjs:61; the new test files stay out of the Spec 86 table), and the surface descriptors and census that cite control-panel.ts and the route by line are left stale on purpose (no test reads them). Queue lines MF-47 and MF-87; the MF-87 row already exists (.cursor/MCFRONTEND-QUEUE.md:682).
Wiring for this card (RR-0501) is the box through the store, the PUT route and the database to the checkout reader, proven by T8.

5. TESTS FIRST (each red before its code, run at the tip the lane is cut from and logged there; 832456c3d is only the tip this plan was read at; fake ids only, never the operator's)
T1. src/tests/control-panel-text-var.logic.test.ts: every key in the text file has an anchored pattern that compiles, is inserted by a migration as a JSON string, and is absent from the seed. Red: no file.
T2. Same file, with a new scripted fake pool that answers by SQL (the stored id row and the map row present, and a variant with them absent; the existing fakePool answers rowCount 0 to everything, control-panel-string-var.logic.test.ts:38-47, so every save would look like a missing row): applyConfigUpdate accepts price_test123 on the Basic key and sends '"price_test123"'; accepts price_test123 followed by a space and a newline and stores it trimmed; accepts ''; refuses sk_test_x, whsec_x, prod_x, "price_ a", a 65-character value and a missing key row, each before any UPDATE and each as ConfigValueRefusedError carrying the key. Red: the accept cases (:505-509 throws for every string on these keys); the refuse cases already throw today and stay green.
T3. Same file, the same scripted fake: one BEGIN..COMMIT holds the id UPDATE and the map UPDATE (old id out, new id in as parcel_tool, the map read FOR UPDATE before the first write); the first save (old id empty, no map line) commits; Basic and Pro swapped in one payload commits; new id mapped to another product, Basic equal to Pro, a missing key row, a missing map row: ROLLBACK and no COMMIT; clearing removes the map line; the same save twice changes no row. Red: no map write.
T4. src/tests/control-panel.ui.test.tsx: a second section after the GROUPS section (not a branch of its loop) draws three text inputs, aria-label the key and the key in capitals as the visible label, with the stored value; typing calls updateDraftLogicVar(key, null, text); with a row absent the section shows one line naming that key and no input; each input carries min-h-11, asserted in the 375px describe at :307; the Confirm Changes modal (:117) shows the old and new string of a text key. Red: not drawn.
T5. src/tests/control-panel.store.test.ts: type then save builds {key, value: null, jsonValue} and passes ConfigUpdatePayloadSchema; clearing sends '' and passes for a text key, while '' on any other key still fails the schema (a 400, as today). Red: '' fails the lower bound for the text key; the other-key case is green today and stays green.
T6. src/tests/control-panel.api.infra.test.ts: a pasted sk_test_ or prod_ value on a text key gives 400 with the message "<key>: <reason>", no audit row, no connect and no UPDATE; a map refusal inside the transaction gives 400 in the same form with an audit row holding the keys only; a database fault during the map write gives the fixed 500 body with no raw error message; a numeric save and a text save both audit keys only (no value in the row); a 65-character value is already a 400 from Zod today (its message names the field path, not the key) and stays green; signed out 401 and a non-session PUT refused (green both; the admin check itself stays locked in admin-mutation-audit.infra.test.ts). Red: 500 today for the in-length bad ids, and the audit-order case.
T7. control-panel-text-var.logic.test.ts, reader lock both ways: every value the price pattern accepts passes parcel-plans.ts:27, every value the portal pattern accepts passes parcel-checkout.ts:295; a planted pattern ^.*$ is red.
T8. src/tests/db/text-settings.db.test.ts (npm run test:db, the repo test container only): after a real save of two fake ids, readPlanPriceIds returns them and resolvePriceProduct (cache reset) returns parcel_tool for each; the first save from the empty map commits; two saves run at once leave the map lines equal to the stored ids; clearing an id leaves readPlanPriceIds answering '' for that plan (checkout then refuses with STRIPE_PRICE_NOT_CONFIGURED, parcel-checkout.ts:151, without a throw) and its map line gone; a refused save leaves both rows byte-equal. A real save commits (applyConfigUpdate opens its own transaction), so the test restores the three keys and the map row in afterAll: src/tests/db/mf47-checkout.db.test.ts:83 asserts the Stripe keys are empty strings in the shared container.
Green both, stated: migration-322-plan-checkout.infra.test.ts:84-86; control-panel-string-var.logic.test.ts:158 and :172; control-panel.logic.test.ts:896-898 (GROUPS keys against the seed) and :955-960 (the seed kinds; LOGIC_VAR_ENUMS equal to the seed's string keys); control-panel.api.infra.test.ts:245 (a transaction fault is a 500); control-panel.ui.test.tsx:156-209; global-config-card-stepfor.logic.test.ts, logic-variable-groups.infra.test.ts and variable-effect.infra.test.ts (the group list and its generated files stay seed-only). The pre-commit hook runs the related tests of every staged src file, control-panel.ts included. Red logs go in docs/reports/reviews/task-71/.

6. SECURITY PATHS
- PUT /api/admin/control-panel/configs: admin session required; verifyAdminAuth also holds the origin check (verify-admin.ts:71) and the admin role (:149-165); the pattern is checked on the server, in the route before the audit write and again inside applyConfigUpdate; one transaction; the audit row holds keys only, as today. A pasted secret key or signing secret fails the pattern and is never stored, and never reaches the audit row or the log. The admin sees 400 with the key and reason (the existing toast shows it), 401 signed out, 500 with nothing half-written on a database fault. A repeated save changes nothing.
- Unchanged and named: the buyer's id comes from the session cookie only (actions.ts:29); the plan key is a closed list (parcel-checkout.ts:179); the return origin never comes from the Host header (client.ts:198-205); the Stripe address is parsed for the exact host (parcel-checkout.ts:71-80, :254). Double click: two Stripe sessions can exist; a second purchase is refused once the first shows (:147, :207-210); a session already open in another tab can still be paid (accepted residual, queue row MF-66). Replayed webhook: dedup, 200, nothing re-applied; an older event after a newer one changes no row.
- Personal data: none added.

7. OPERATOR STEPS (no DB job, no typed GO in this card)
Step 1, before the build relies on F2, run by the operator or the DB lane, read-only, on dev:
SELECT variable_key, variable_value_json FROM logic_variables WHERE variable_key IN ('stripe_price_id_parcel_tool_basic','stripe_price_id_parcel_tool_pro','stripe_portal_configuration_id_parcel_tool','stripe_price_product_map') ORDER BY 1;
Expected: four rows (three empty strings and the map object). The fourth key is the map the save writes to. If any row is absent: the build still goes ahead (its tests use the test container), the page shows the group with a line naming each missing setting (C5), and steps 4 to 6 wait; the missing migration (322, or 228 for the map) is put to the operator as its own DB job with a fresh rehearsal and his typed GO. The lane runs no migration.
Step 2, by his own hand, never by an agent: the sandbox secret key and the webhook signing secret into the app's environment (the signing secret is printed by `stripe listen`), and the MaxBLD return origin for a non-production run.
Step 3: owner y at the push (the queue file, the prereg and the panel record are protected paths).
Step 4, after the push, in the admin Control Panel, group "MaxBLD Stripe": paste the MaxBLD Basic price id into the box stripe_price_id_parcel_tool_basic and the MaxBLD Pro price id into stripe_price_id_parcel_tool_pro (the two price ids recorded in STRIPE-IDS.md; the price id, not the product id, which the box refuses). Leave the portal box empty until the portal configuration id is in hand (card 8). Save. The page writes the two map lines itself; a good save shows the toast "Configs Saved" (useUpdateConfigs.ts:44) and the boxes keep the stored values after the refetch. If the group shows a missing-setting line instead of a box, the rows are missing: stop and go back to step 1. Wait one minute (60-second cache, entitlements/index.ts:357), and do not start the forwarder or the drill before that minute has passed.
Step 5, the drill that closes the card (RR-0529 item 3), about 15 minutes, runbook section 2 (its Prereqs line, :20, names stripe_price_id_default, which does not apply to MaxBLD: the ids are the ones saved in step 4; the runbook file is not edited): a bad signature gives 400; each of the six handled events gives 200; the same event twice leaves one row. He pastes the forwarder output to the orchestrator.
Step 6: the orchestrator records the evidence; task-71 closes; the buy with a test card is the first step of card 7's walk.

8. NOT BUILT, AND WHERE IT GOES
- Card 7 (task-466, plan ruled in ~/Buildo-scratch/mcfrontend/MF-86/plan.md): every page and button a buyer sees, the return addresses, the landing links and prices, the display-price settings and their migration. The line: card 6 ends where the server action returns a Stripe address once the ids are set; card 7 starts where a page calls it. Note for card 7: the sandbox Pro price shows $9.99, not the $14.99 of MD:22; he chose to keep it for now.
- Card 8 (task-468): sign-out, web Account, the portal button, the portal id value, the new-portal preview and the paused state.
- Later: the automated Stripe drill, MF-66, overage, live ids, the web live switch (src/lib/surfaces/maxbld-web.ts:19).
- Struck as not asked for: boxes for the support inbox, the Buildo price id and the overage price id; an edit of the runbook file; a Stripe lookup of the pasted price on save (amount, currency, livemode), which would add a Stripe call to the admin route that nothing in the card or the ruling names.
- schema.ts (F15): a line on the loose-ends card.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-87-1.json, docs/reports/panels/MF-87.json, src/lib/admin/text-settings.json, src/lib/admin/control-panel.ts, src/app/api/admin/control-panel/configs/route.ts, src/features/admin-controls/components/GlobalConfigCard.tsx, src/features/admin-controls/components/ConfirmSyncModal.tsx, src/features/admin-controls/store/useAdminControlsStore.ts, src/tests/control-panel-text-var.logic.test.ts, src/tests/db/text-settings.db.test.ts, src/tests/control-panel.ui.test.tsx, src/tests/control-panel.store.test.ts, src/tests/control-panel.api.infra.test.ts, src/tests/control-panel-string-var.logic.test.ts, docs/specs/02-web-admin/86_control_panel.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, .cursor/MCFRONTEND-QUEUE.md, scripts/steps/_schema/src-sql-ledger.json

The store file is edited only if T5 shows it must be. The ledger is on the line because the new SQL in control-panel.ts moves it (the pre-commit check src-sql-ledger.mjs --check refuses a stale one, and the scope check refuses a staged path off the line): before the work commit that stages control-panel.ts the lane runs node scripts/analysis/src-sql-ledger.mjs --write and stages the ledger with it. The path is under scripts/steps/, so the resolver adds the rule list step-132 to this card's lists (scripts/analysis/rule-lists.json, row step-pipeline). No other generated or derived file moves: the other pre-commit generators read the seed, descriptors, census, step census or the specs' Target Files tables, none of which this card edits, and the logic-variable groups and effect files list declared seed keys only (the text keys are not in the seed). New files on the line: the prereg, the panel record, text-settings.json, control-panel-text-var.logic.test.ts, text-settings.db.test.ts. Red logs and review records go in docs/reports/reviews/task-71/, which needs no entry. A generated file that moves outside the line (the system map, an admin census file) stops the lane: it reports the path and the orchestrator decides.

9. RISKS
1. F2 is a log, not a reading; step 1 settles it.
2. The 60-second map cache: a checkout tried within a minute of the save can answer "price not mapped", and a subscription webhook arriving in that minute is mapped to the default product lead_gen, not refused (entitlements/index.ts:393, webhooks/stripe/route.ts:483); no real subscription exists before the first save, so only the drill's own events can fall in the window, which step 4 keeps out.
3. Nothing in this card can be walked in a browser as a buyer; the proof is tests T1 to T8, the admin save and the drill.
4. The board commits by itself every few minutes; the lane is cut from the tip at launch.
5. The double-buy residual stays open until MF-66.

Plan review round 1: 39 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-71/GROUNDER-PLAN.md; triage docs/reports/reviews/task-71/TRIAGE-PLAN.md
plan-compliance-inc-1-2#6 MED folded run at the tip the l
plan-compliance-ms-1-2#3 MED folded zero by-law moves, b
plan-compliance-surface-136#3 MED folded OWED rows and cannot
plan-compliance-surface-136#4 MED folded a refine on the upda
plan-engineering-eng-all#1 MED folded a database fault dur
plan-engineering-eng-all#2 HIGH folded class min-h-11 (44px
plan-engineering-eng-all#3 HIGH folded each input carries m
plan-error-paths#1 HIGH folded the route runs check
plan-error-paths#2 HIGH folded An old id with no ma
plan-error-paths#3 MED folded Before the first wri
plan-error-paths#4 MED folded checked after all th
plan-error-paths#5 MED folded accepts price_test12
plan-error-paths#6 MED folded clearing an id leave
plan-security#1 HIGH folded so a pasted secret c
plan-ux#1 HIGH folded the group is not hid
plan-ux#2 MED folded The card shows the m
plan-ux#3 MED folded a good save shows th
plan-ux#4 MED folded which does not apply
in#1 HIGH folded so a branch inside t
in#2 HIGH folded the closed-list refu
in#3 HIGH folded shows the string jso
in#4 MED folded note and label go in
in#5 MED folded (ids are saved in th
in#6 MED folded the round id is clai
rc#1 MED folded the stack's state is
rc#2 MED folded a subscription webho
rg#1 HIGH folded the A3 shape, contro
rg#2 HIGH folded the card draws a sec
rg#3 MED folded The audit row is unc
rg#4 MED folded gets the label dead,

## Implementation Notes
Dated note 2026-11-19 (M-246, prior text kept; RR-0307 · task-71 · Backlog; operator, verbatim: "it appears we will need it so we should build it")

2026-11-25 (RR-0498 item 4, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, operator '4. yes later'): the nightly tests move to a later increment and checkout does not wait on them. McWeb.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McWeb card 1 of 3 (checkout, with task-72); McWeb comes after McApp and includes the wiring of its pages (operator: 'for McWeb also need to include wiring here').

2026-11-26 taken on the board at lane launch (lane BL-MCWEB71, worktree /Users/brettpreston_macmini/Buildo-wt-mcweb71, branch wf2/mcweb71), RR-0240

2026-11-26 commit 0 (lane BL-MCWEB71): prereg-MF-87-1.json (round 207, claimed in ~/Buildo-scratch/ids/round-207; no by-law path, nothing moves; rules[] FE-11, FE-31, FE-54; totals copied from prereg-MF-49-1.json, the newest prereg) and the panel record docs/reports/panels/MF-87.json, committed alone and first (.cursor/MCBYLAWS-QUEUE.md:109).

2026-11-26 task-72 absorbed (plan section 3): its dated note and the label dead added in a docs-only commit before the first code commit; it stays LATER.

2026-11-26 tests first (plan section 5): T1-T8 written at the cut tip a4dcdf0ca; red = a commit attempt with only the test and task files staged, the pre-commit related run refusing it (docs/reports/reviews/task-71/red.out).

2026-11-26 build notes (lane BL-MCWEB71), recorded, not re-planned: (1) red: the first attempt (red.out) was refused at the whole-project typecheck (the two new test files import names that did not exist); a second attempt with the two new files set aside (red-2.out) ran the related tests: 11 failed (T4, T5 clearing, T6 in-length ids and audit), as planned; the T6 65-character, 401/403 and map-write 500 cases were green before, as planned. (2) the MaxBLD Stripe group is drawn in a div with the same heading classes, not a section element, so the zero-rows lock at control-panel.ui.test.tsx:203-214 (no section when no seed row is loaded) stays green while the group still shows its missing-row lines; the missing-row lines are p elements, not labels. (3) applyConfigUpdate also refuses a non-string value on a text key (a numeric save would null the stored id); checkTextSetting answers 'expects a text value'. (4) a stored map that is not a JSON object is refused like a missing map row. (5) the store needed no edit (T5 green on the existing updateDraftLogicVar and computeDiff); control-panel-string-var.logic.test.ts needed no edit. (6) src-sql-ledger.json rewritten with --write (control-panel.ts SQL moved); surface registry, rule-lists page and typecheck current.

2026-11-26 fix after the station (8f689edf4 FAIL, non-null-assertion-comment and search-parser-guard case A, 00_engineering_standards.md:47 section 2.3): the four non-null assertions in writePriceProductMap (control-panel.ts) are removed with a real guard, a key-to-product map built once from text-settings.json; no ceiling or pin edited. Behaviour unchanged.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.1
- .cursor/MCFRONTEND-QUEUE.md#L332 sha256=e3b0c44298fc
- ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1 sha256=f820d870862f
- docs/reports/reviews/task-71/GROUNDER-PLAN.md
- docs/reports/reviews/task-71/TRIAGE-PLAN.md
- docs/reports/reviews/task-71/seat-integration-1.md
- docs/reports/reviews/task-71/seat-reality-check-1.md
- docs/reports/reviews/task-71/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md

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
- RR-0477 phone test now; batching rule adopted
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
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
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
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0162 Answer ONE-1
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
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first — "it appears we will need it so we should build it" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1182)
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
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split (names RR-0488) — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle (names RR-0529) — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first (names task-71, RR-0307) — "it appears we will need it so we should build it" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1182)

## Prior reviews and lane reports
### task-71 (this task)
- docs/reports/reviews/task-71/FINDINGS-PLAN.md
- docs/reports/reviews/task-71/FOLD-CHECK.md
- docs/reports/reviews/task-71/GROUNDER-PLAN.md
- docs/reports/reviews/task-71/QUESTIONS-RULED.md
- docs/reports/reviews/task-71/TRIAGE-PLAN.md
- docs/reports/reviews/task-71/seat-integration-1.md
- docs/reports/reviews/task-71/seat-reality-check-1.md
- docs/reports/reviews/task-71/seat-regression-1.md
- docs/reports/lanes/2026-11-19/BL-A6/REPORT.md (lane report naming task-71)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-71)

## Dependencies
- (none)
