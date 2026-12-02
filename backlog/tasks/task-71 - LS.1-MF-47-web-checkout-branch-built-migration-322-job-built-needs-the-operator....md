---
id: TASK-71
title: >-
  McWeb card 6, web checkout: Stripe ids saveable in admin, operator values,
  test-mode drill
status: BUILT
assignee:
  - '@lane-BL-MCWEB71'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-02T14:45:00Z'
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
  - docs/reports/reviews/task-71/GROUNDER-PLAN.md
  - docs/reports/reviews/task-71/TRIAGE-PLAN.md
  - docs/reports/reviews/task-71/seat-integration-1.md
  - docs/reports/reviews/task-71/seat-reality-check-1.md
  - docs/reports/reviews/task-71/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-11-26/BL-MCWEB71/REPORT.md
  - docs/reports/lanes/2026-11-26/BL-MCWEB71/GROUNDER.md
  - docs/reports/lanes/2026-11-26/BL-MCWEB71/TRIAGE.md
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
- [x] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [x] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [x] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-19 (M-246, prior text kept; RR-0307 · task-71 · Backlog; operator, verbatim: "it appears we will need it so we should build it")

2026-11-25 (RR-0498 item 4, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, operator '4. yes later'): the nightly tests move to a later increment and checkout does not wait on them. McWeb.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McWeb card 1 of 3 (checkout, with task-72); McWeb comes after McApp and includes the wiring of its pages (operator: 'for McWeb also need to include wiring here').

2026-11-26 taken on the board at lane launch (lane BL-MCWEB71, worktree /Users/brettpreston_macmini/Buildo-wt-mcweb71, branch wf2/mcweb71), RR-0240

2026-11-26 commit 0 (lane BL-MCWEB71): prereg-MF-87-1.json (round 207, claimed in ~/Buildo-scratch/ids/round-207; no by-law path, nothing moves; rules[] FE-11, FE-31, FE-54; totals copied from prereg-MF-49-1.json, the newest prereg) and the panel record docs/reports/panels/MF-87.json, committed alone and first (.cursor/MCBYLAWS-QUEUE.md:109).

2026-11-26 task-72 absorbed (plan section 3): its dated note and the label dead added in a docs-only commit before the first code commit; it stays LATER.

2026-11-26 tests first (plan section 5): T1-T8 written at the cut tip a4dcdf0ca; red = a commit attempt with only the test and task files staged, the pre-commit related run refusing it (docs/reports/reviews/task-71/red.out).

2026-11-26 build notes (lane BL-MCWEB71), recorded, not re-planned: (1) red: the first attempt (red.out) was refused at the whole-project typecheck (the two new test files import names that did not exist); a second attempt with the two new files set aside (red-2.out) ran the related tests: 11 failed (T4, T5 clearing, T6 in-length ids and audit), as planned; the T6 65-character, 401/403 and map-write 500 cases were green before, as planned. (2) the MaxBLD Stripe group is drawn in a div with the same heading classes, not a section element, so the zero-rows lock at control-panel.ui.test.tsx:203-214 (no section when no seed row is loaded) stays green while the group still shows its missing-row lines; the missing-row lines are p elements, not labels. (3) applyConfigUpdate also refuses a non-string value on a text key (a numeric save would null the stored id); checkTextSetting answers 'expects a text value'. (4) a stored map that is not a JSON object is refused like a missing map row. (5) the store needed no edit (T5 green on the existing updateDraftLogicVar and computeDiff); control-panel-string-var.logic.test.ts needed no edit. (6) src-sql-ledger.json rewritten with --write (control-panel.ts SQL moved); surface registry, rule-lists page and typecheck current.

2026-11-26 fix after the station (8f689edf4 FAIL, non-null-assertion-comment and search-parser-guard case A, 00_engineering_standards.md:47 section 2.3): the four non-null assertions in writePriceProductMap (control-panel.ts) are removed with a real guard, a key-to-product map built once from text-settings.json; no ceiling or pin edited. Behaviour unchanged.

2026-11-26 output review round 1 (after STATION PASS on ee5068c61): code-review lens on the whole task diff a4dcdf0ca..ee5068c61, one input (in-out-code-review-p1), context docs/reports/reviews/task-71/context-r3.md; out-code-review-p1.txt holds 3 findings (MED 1, LOW 1, NIT 1), untriaged, listed in docs/reports/lanes/2026-11-26/BL-MCWEB71/FINDINGS.md. Grounder owed (RR-0359); the task stays RUNNING.

2026-11-26 grounder round 1 (Cairn-Ground-O71): 2 recorded (p1#1 LOW, p1#3 NIT), 1 rejected (p1#2), no fix, no round 2. The p1#3 guard (map line removed only when it points at the key's own product) is not among the build-note deviations.

2026-11-26 acceptance evidence: AC1 prereg-MF-87-1.json alone in 917b1cc7a; AC2 plan section 5 T1-T8, plan review round 1 (docs/reports/reviews/task-71/GROUNDER-PLAN.md); AC3 the brief's Write scope (BRIEF.md); AC4 plan lens set (docs/reports/reviews/task-71/plan-*.txt); AC5 docs/reports/reviews/task-71/FOLD-CHECK.md; AC6 red.out, red-2.out, green on 8f689edf4, station PASS on ee5068c61; AC7 out-code-review-p1.txt in 81921ebef, GROUNDER.md in the close; AC8 the MF-87 row existed (.cursor/MCFRONTEND-QUEUE.md:682) before the work. DoD 1 plan section 1; 2 and 3 the red and green records and the real hooks, none bypassed; 4 station PASS ee5068c61; 5 RR-0529 verbatim in the Spec 86, Spec 20 and queue dated notes; 6 task file and queue rows in 8f689edf4; 10 the report ends in a STATUS line. Left unticked: DoD 7 (the card is BUILT, not DONE), DoD 8 (two small guards beyond the plan, recorded in the build notes), DoD 9 (no principle line on the card).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcweb71 (lane BL-MCWEB71): commit 0 917b1cc7a (prereg-MF-87-1.json, round 207; panel record MF-87.json); f39be45ab (task-72 absorbed, label dead); work 8f689edf4 and fix ee5068c61 (station PASS on ee5068c61, hooks green). The text kind of admin setting (src/lib/admin/text-settings.json); the three MaxBLD Stripe ids (Basic and Pro price ids, portal id) saved on the existing settings card; the price-to-product map written in the same save, rows read FOR UPDATE; a bad value refused with 400 naming the key and the reason, never the value. Output review round 1 records 81921ebef, grounder Cairn-Ground-O71. BUILT, not DONE: the card is done only after the operator's manual Stripe test-mode drill (plan section 7 step 5, RR-0529 item 3); operator steps 1, 2, 4 and 5 remain.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-11-26/BL-MCWEB71/GROUNDER.md; triage docs/reports/lanes/2026-11-26/BL-MCWEB71/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
