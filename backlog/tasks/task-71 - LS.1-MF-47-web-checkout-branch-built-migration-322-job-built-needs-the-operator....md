---
id: TASK-71
title: >-
  McWeb card 6, web checkout: Stripe ids saveable in admin, operator values,
  test-mode drill
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-26T19:06:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.1
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:RH
  - comp:GO
  - comp:ID
  - comp:STO
  - comp:AV3
  - comp:HS
  - McWeb
milestone: m-2
dependencies: []
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.1
  - .cursor/MCFRONTEND-QUEUE.md#L332 sha256=e3b0c44298fc
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3001
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LS.1 MF-47 web checkout: branch built (migration 322 job built); needs the operator Stripe price ids and portal id, the DB job rehearsal and typed GO, and the owner-y push (protected paths)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day operator time

Plan text at the snapshot: queue status BUILT (heading LATER); to do: operator Stripe price ids and portal id, DB job rehearsal, typed GO, owner-y push
landingPush: launch (see PUSHES.md)
slicePart: launch: billing
planNote: integrate: status queue status BUILT (heading LATER); to do: operator Stripe price ids and portal id, DB job rehearsal, typed GO, owner-y push (LS-F: origin:.cursor/MCFRONTEND-QUEUE.md:333 "Status: BUILT")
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
F2. Migration 322 dev record: ~/Buildo-scratch/dbjobs/MF47-322/dev/job.log ends "c3 PASS: the post state matches" at 2026-11-16 13:04:28. The rehearsal restored the test stack to before 322 (REHEARSAL.pass, restore=PASS). Not re-checked against a database (section 7 step 1).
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
- task-72 is absorbed: a dated note "absorbed into task-71 (RR-0501 MD:2608, RR-0529 MD:2733); no lane is launched for this card", the form of task-357's notes. Its status is not moved to a finished status by the lane (a finished status on a second card is checked as a close of its own, check-lane-close.mjs:4-5).
- Retitle task-71 first (RR-0529 item 4): "McWeb card 6, web checkout: Stripe ids saveable in admin, operator values, test-mode drill". The plan hash covers the title (check-lane-close.mjs:657), so the retitle comes before the plan evidence is written.
- Launch as the board stands: not refused for status, milestone, dependencies or rule lists (F13, F14). It is refused today for one reason only: docs/reports/reviews/task-71/ does not exist yet (the orchestrator's plan evidence, written after this plan is on the card).
- Row id for the work: MF-87. Work commits carry `McFrontend-Task: MF-87`; commit 0 lands prereg-MF-87-1.json alone (task "MF-87", rules RULED rows only: FE-11, FE-31; zero moves; totals copied from the newest prereg; a round id claimed in the id ledger) and the panel record is docs/reports/panels/MF-87.json. As planned the gate does not ask for either (F10); they are the card's acceptance lines 1 and 7 and they cover a generated file moving under a frontend path.
- MF-47 needs no new prereg: no commit carries its trailer and nothing under src/app/(maxbld)/ is edited. If a fix there proves necessary it is outside the scope line: stop and come back (it would need prereg-MF-47-2, since only the newest counts).

4. THE CHANGE, IN BUILD ORDER
Commit 0: prereg-MF-87-1.json alone.
C1. New data file src/lib/admin/text-settings.json: group label "MaxBLD Stripe"; three keys, each with an anchored pattern (the two price keys accept price_ ids, the portal key bpc_ ids) and, on the two price keys, "map_product": "parcel_tool". Reason for the file: the seed's kinds are closed (src/tests/control-panel.logic.test.ts:955-960) and the ids are locked out of the seed (F5). Approved by RR-0529 item 1.
C2. control-panel.ts: a string is accepted when the key is a closed-list key and the value is in its list (unchanged), or the key is in the text file and the value is empty (unset, the migration's own convention) or matches its pattern. Anything else is refused before any UPDATE. The Zod lower bound for a string moves from 1 to 0. A text key whose row is missing is refused (never a save that reports success and writes nothing).
C3. control-panel.ts, the map (RR-0529 item 2): in the same transaction, for a key with map_product: read the stored id, remove it from stripe_price_product_map, add the new id with that product. Roll back when the new id already maps to another product, when Basic and Pro would hold the same id (parcel-plans.ts:41 treats that as ambiguous), or when the map row is missing.
C4. configs/route.ts: a refused value returns 400 with a message naming the key; the audit row also records the new value of each text key (ids, not secrets).
C5. GlobalConfigCard.tsx: a third branch beside the closed-list select: a plain text input, aria-label the key, calling the existing updateDraftLogicVar(key, null, text); the group is hidden when its rows are absent (the rule at :128). No new component file.
C6. Docs: dated notes in Spec 86 (the text kind) and Spec 20 section 2 (ids are saved in the admin page; the MaxBLD set-up and drill steps of section 7). Queue lines MF-47 and MF-87.
Wiring for this card (RR-0501) is the box through the store, the PUT route and the database to the checkout reader, proven by T8.

5. TESTS FIRST (each red on 832456c3d before its code; fake ids only, never the operator's)
T1. src/tests/control-panel-text-var.logic.test.ts: every key in the text file has an anchored pattern that compiles, is inserted by a migration as a JSON string, and is absent from the seed. Red: no file.
T2. Same file: applyConfigUpdate accepts price_test123 on the Basic key and sends '"price_test123"'; accepts ''; refuses sk_test_x, whsec_x, prod_x, "price_ a" and a 65-character value, each before any UPDATE. Red: :505-509 throws for every string on these keys.
T3. Same file: one BEGIN..COMMIT holds the id UPDATE and the map UPDATE (old id out, new id in as parcel_tool); new id mapped to another product, Basic equal to Pro, a missing key row, a missing map row: ROLLBACK and no COMMIT; clearing removes the map line; the same save twice changes no row. Red: no map write.
T4. src/tests/control-panel.ui.test.tsx: the group draws three text inputs labelled by key with the stored value; typing calls updateDraftLogicVar(key, null, text); absent when the rows are absent. Red: not drawn.
T5. src/tests/control-panel.store.test.ts: type then save builds {key, value: null, jsonValue} and passes ConfigUpdatePayloadSchema; clearing sends '' and passes. Red: '' fails the lower bound.
T6. src/tests/control-panel.api.infra.test.ts: a bad id gives 400 naming the key and nothing written; the audit row carries key and new value; signed out 401 and a non-session PUT refused (green both). Red: 500 today.
T7. control-panel-text-var.logic.test.ts, reader lock both ways: every value the price pattern accepts passes parcel-plans.ts:27, every value the portal pattern accepts passes parcel-checkout.ts:295; a planted pattern ^.*$ is red.
T8. src/tests/db/text-settings.db.test.ts (npm run test:db, the repo test container only): after a real save of two fake ids, readPlanPriceIds returns them and resolvePriceProduct (cache reset) returns parcel_tool for each; a refused save leaves both rows byte-equal.
Green both, stated: migration-322-plan-checkout.infra.test.ts:84-86; control-panel-string-var.logic.test.ts:158 and :172; control-panel.logic.test.ts:955-960. Red logs go in docs/reports/reviews/task-71/.

6. SECURITY PATHS
- PUT /api/admin/control-panel/configs: admin session required; the pattern is checked on the server; one transaction; audit first. A pasted secret key or signing secret fails the pattern and is never stored or logged. The admin sees 400 with the key and reason, 401 signed out, 500 with nothing half-written on a database fault. A repeated save changes nothing.
- Unchanged and named: the buyer's id comes from the session cookie only (actions.ts:29); the plan key is a closed list (parcel-checkout.ts:179); the return origin never comes from the Host header (client.ts:198-205); the Stripe address is parsed for the exact host (parcel-checkout.ts:71-80, :254). Double click: two Stripe sessions can exist; a second purchase is refused once the first shows (:147, :207-210); a session already open in another tab can still be paid (accepted residual, queue row MF-66). Replayed webhook: dedup, 200, nothing re-applied; an older event after a newer one changes no row.
- Personal data: none added.

7. OPERATOR STEPS (no DB job, no typed GO in this card)
Step 1, before the build relies on F2, run by the operator or the DB lane, read-only, on dev:
SELECT variable_key, variable_value_json FROM logic_variables WHERE variable_key IN ('stripe_price_id_parcel_tool_basic','stripe_price_id_parcel_tool_pro','stripe_portal_configuration_id_parcel_tool','stripe_price_product_map') ORDER BY 1;
Expected: four rows (three empty strings and the map object). The fourth key is the map the save writes to. If any row is absent: the build still goes ahead (its tests use the test container), the page hides the group, and steps 4 to 6 wait; the missing migration (322, or 228 for the map) is put to the operator as its own DB job with a fresh rehearsal and his typed GO. The lane runs no migration.
Step 2, by his own hand, never by an agent: the sandbox secret key and the webhook signing secret into the app's environment (the signing secret is printed by `stripe listen`), and the MaxBLD return origin for a non-production run.
Step 3: owner y at the push (the queue file, the prereg and the panel record are protected paths).
Step 4, after the push, in the admin Control Panel, group "MaxBLD Stripe": paste the MaxBLD Basic price id into the box stripe_price_id_parcel_tool_basic and the MaxBLD Pro price id into stripe_price_id_parcel_tool_pro (the two price ids recorded in STRIPE-IDS.md; the price id, not the product id, which the box refuses). Leave the portal box empty until the portal configuration id is in hand (card 8). Save. The page writes the two map lines itself. Wait one minute (60-second cache, entitlements/index.ts:357).
Step 5, the drill that closes the card (RR-0529 item 3), about 15 minutes, runbook section 2: a bad signature gives 400; each of the six handled events gives 200; the same event twice leaves one row. He pastes the forwarder output to the orchestrator.
Step 6: the orchestrator records the evidence; task-71 closes; the buy with a test card is the first step of card 7's walk.

8. NOT BUILT, AND WHERE IT GOES
- Card 7 (task-466, plan ruled in ~/Buildo-scratch/mcfrontend/MF-86/plan.md): every page and button a buyer sees, the return addresses, the landing links and prices, the display-price settings and their migration. The line: card 6 ends where the server action returns a Stripe address once the ids are set; card 7 starts where a page calls it. Note for card 7: the sandbox Pro price shows $9.99, not the $14.99 of MD:22; he chose to keep it for now.
- Card 8 (task-468): sign-out, web Account, the portal button, the portal id value, the new-portal preview and the paused state.
- Later: the automated Stripe drill, MF-66, overage, live ids, the web live switch (src/lib/surfaces/maxbld-web.ts:19).
- Struck as not asked for: boxes for the support inbox, the Buildo price id and the overage price id; an edit of the runbook file.
- schema.ts (F15): a line on the loose-ends card.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-87-1.json, docs/reports/panels/MF-87.json, src/lib/admin/text-settings.json, src/lib/admin/control-panel.ts, src/app/api/admin/control-panel/configs/route.ts, src/features/admin-controls/components/GlobalConfigCard.tsx, src/features/admin-controls/store/useAdminControlsStore.ts, src/tests/control-panel-text-var.logic.test.ts, src/tests/db/text-settings.db.test.ts, src/tests/control-panel.ui.test.tsx, src/tests/control-panel.store.test.ts, src/tests/control-panel.api.infra.test.ts, src/tests/control-panel-string-var.logic.test.ts, docs/specs/02-web-admin/86_control_panel.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, .cursor/MCFRONTEND-QUEUE.md

The store file is edited only if T5 shows it must be. New files on the line: the prereg, the panel record, text-settings.json, control-panel-text-var.logic.test.ts, text-settings.db.test.ts. Red logs and review records go in docs/reports/reviews/task-71/, which needs no entry. A generated file that moves outside the line (the system map, an admin census file) stops the lane: it reports the path and the orchestrator decides.

9. RISKS
1. F2 is a log, not a reading; step 1 settles it.
2. The 60-second map cache: a checkout tried within a minute of the save can answer "price not mapped".
3. Nothing in this card can be walked in a browser as a buyer; the proof is tests T1 to T8, the admin save and the drill.
4. The board commits by itself every few minutes; the lane is cut from the tip at launch.
5. The double-buy residual stays open until MF-66.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-19 (M-246, prior text kept; RR-0307 · task-71 · Backlog; operator, verbatim: "it appears we will need it so we should build it")

2026-11-25 (RR-0498 item 4, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, operator '4. yes later'): the nightly tests move to a later increment and checkout does not wait on them. McWeb.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McWeb card 1 of 3 (checkout, with task-72); McWeb comes after McApp and includes the wiring of its pages (operator: 'for McWeb also need to include wiring here').
<!-- SECTION:NOTES:END -->
