---
id: TASK-547
title: >-
  TOOLS.LIGHT - the light path for phone page cards: a marked card is refused at
  launch, at every commit and at close outside its allowed page-data paths
  (RR-1109, RR-1110, RR-1111, RR-1114)
status: LATER
assignee: []
created_date: '2026-12-11T20:00:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-541
  - TASK-540
priority: high
type: build
project: McIncrement
ordinal: 218210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title (the drafter's): TOOLS.LIGHT - the light path for phone page cards: a marked card is refused at launch, at every commit and at close if it touches a database, API, engine, schema, binding, spec, sign-in or unlisted path; style, layout and named animation values change inside existing components by a position-based check; it reuses tasks 540, 541 and 542 and still meets every schema-page and surface check (RR-1109, RR-1110, RR-1111, RR-1112, RR-1114)

What it brings (stated plainly, as the plan grounder told the operator)
- This card adds refusals. It saves no time until the trial's evidence allows a review to be dropped. Time saved is NOT MEASURED.
- Few past cards would have qualified. The drafter's replay of the study's 38 card Files lines against a path list passed on about 3. The grounder re-read the 510, 525, 532 and 545 Files lines. Only a 532-like line passes. 510 does not: its line names mobile/src/lib/buildFrame.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx and src/tests/property/buildFrame.property.test.ts. The 38-card replay itself is NOT VERIFIED by the grounder.
- Task-545 fits only in part. It edits BuildAnimation.tsx, ReportPageHost.tsx, AccountBinding.tsx, TrackedBinding.tsx, static-page.json, app.json, a png and brand-images.ts. Its animation group adds loading-only keys and moves a bubble, which is structure, so it stays on the full path. Only its value items could ride this path.
- What it does give: a refusal that runs where today only a card's text and reviewers stand between a page card and a migration or API route. Nothing today refuses a page card whose own Files line names migrations/ or src/app/api (check-task-files.mjs:69-71 compares staged paths to the line only).

Type: build. Task number, lane label, project and milestone come from the orchestrator (RR-1091: "Both tooling cards should have TASK numbers and lane lables."). Order: runs after task-546, task-540 and task-541 land, before task-542 (RR-1112, RR-1085).

Rulings, verbatim, with ids
- RR-1109, operator: "We also should include smae changes to tests etc as per this morning to this path as well."
- RR-1109 Context, operator, earlier the same afternoon (typos kept): "What is you dont follow the schema rules? what if you change the dtabase somehow etc.  look at teh high and critical errors on the reviews of the page work? How do we kow the components beneath it are correct. We do want it code free as much as possible and adhere to the McDonadl's Aright V4 etc.  can this be worked into the plan. Another tooling page potentially - PATH LIGHT PHONE AND WEB."
- RR-1110, operator: "this path should also include changes to animations and generating the picture tuner images"
- RR-1111, operator: "we shouldn't run this card yet. We should wait for the Light path for the tooling for phone. Let's just focus on the tooling card. This shuld be the third tooling card."
- RR-1112, operator: "546,540, Light path and then 542". Ruled order: task-546, task-540, the light path, then task-542. RR-1085 puts task-541 after 540 and before 542. RR-1112 does not name 541; that is the orchestrator's reading, not a fresh question.
- RR-1114, operator: "1/ yes 2. yes 3. yes 4. yes 5. yes 5. yes.  it still needs to adhere to the standards for a schema page and the surfaces etc. let's do it". The questions he answered, in the orchestrator's words: 1 build it now as the third tooling card; 2 a light card may change style, layout and named animation values inside an existing component, those only; 3 the first trial is phone only (content and constants), web later; 4 his look on the phone is optional, recorded when he gives it; 5 the morning's test changes are the items already on tooling cards 1, 2 and 3, reused not rebuilt; 6 "McDonald's Airtight V4" means the page standard in Specs 126, 128, 135 and 136. The orchestrator's Reading is that the second "5. yes" answers question 6. The repo has no "Airtight V4"; Airtight V3 is at 124_step_standard_policy.md:282.
- RR-0477, operator: "Keep anything with a database step or its own operator question on its own card."
- RR-0690, operator: "5. yes" on a sizing rule whose text included "no database step in a page card" (the orchestrator's text; its validation called it "a planning rule only"; item A makes it a refusal). RR-0690 decision 9, "9. yes": phone tests at commit are "its own card" with a ruling to re-pin the commit cap.
- RR-0359 (the 2026-11-21 entry), operator: "That's ridiculous to fold before the grounder review - the focus is on getting it right".
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator, the yardstick: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it". No card carries the front-end tests that would offset that loss. RR-1085's Reading says the report-page tests card is not placed. This card does not build it.
- RR-0968, operator: "we do have the option of expanding the size first and then expand to another card".
- Rules: Spec 126:74 "Screens are declared as data and drawn by the shared bindings; no page code." Spec 126:75 "Existing components only." Spec 128:56 and fe.45 list animation among the five client-side things. Spec 136 fe.46 is the library rule. Spec 137 7.1: "A review range stays within about 80,000 characters of diff per part, two parts at most".

THE RULE OF THIS CARD, from RR-1114: a light card still adheres to the standards for a schema page and the surfaces.
Each check below applies to a light card unchanged. This card edits none of them and switches none off.
- Surface validator arms, scripts/surfaces/surface-validate.mjs:38-43 (S-gen, S-golden, S-parity, binding, closed-status) and :72 (SV-DESC, SV-SCREEN, SV-SBIND, SV-PAGE). The arms are defined at scripts/surfaces/screen-checks.mjs:514. They run through tests at the station and pre-push, not at the commit.
- Golden props carry no raw string or number: propsProblems, screen-checks.mjs:358.
- The page table check SV-PAGE: screen-checks.mjs:409-514. A binding module that calls the page builder must be in bindings.json.
- generate-surface-registry --check at commit: .husky/pre-commit-checks.sh:31.
- report-schema.mjs --check, including RS-12: :35.
- rule-lists.mjs page --check: :37.
- The McBylaws gate, gate.mjs --staged: :12. For a McFrontend path it demands:
- a McFrontend-Task trailer;
- a prereg-MF file, found by findFrontendPrereg (scripts/analysis/mcbylaws/cite-arms.mjs:83, used :154);
- a panel record docs/reports/panels/MF-n.json whose plan and output are real text (panel.mjs recordOk :30);
- the McFrontend queue read (gate.mjs:583).
- A light card still carries its prereg, its panel record, its queue row (written by the orchestrator, RR-0690 decision 4) and its red evidence.
- Light paths add refusals on top of these. They remove none.

ITEMS (tests first, red then green)

A. The marker, the qualifier and the launch refusal (about 15,000 characters, a guess)
- Marker: a line "Path: light" in the Description. The Plan hash covers title and body (check-lane-close.mjs:769-773), so the marker is bound only up to the launch.
- One exported function lightQualify in scripts/analysis/rule-lists.mjs. Data in scripts/analysis/rule-lists.json, key light_path {allow, deny, tables, records_exempt}.
- backlog-lane.mjs calls it after codeTypeError (:70-71), so the dry run refuses too. plan-prep review (rule-lists.mjs:749) calls the same function.
- A launch sees Files entries, not paths. Every entry must be an exact file path. A directory or glob entry is refused.
- Allow list, exact paths (the planner confirms each exists):
- Phone content: scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, mobile_parcel_opening.content.json, mobile_parcel_account.content.json, mobile_parcel_wall.content.json, mobile_parcel_semi_question.content.json, mobile_parcel_disambiguation_map.content.json, and scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json. Admin and web login content are out.
- Named constants tables: mobile/src/constants/buildAnimation.ts, mobile/src/constants/reportPage.ts (BUILD_STAGE_LAYOUT only), mobile/src/constants/parcelSearch.ts, mobile/src/constants/lotMap.ts. Only the tables named in light_path.tables are open. mobile/src/constants/contracts.ts is out (it mirrors rate limits and score caps from docs/specs/_contracts.json). authPage.ts is out for the trial (see the SEC_WORDS rule).
- Named components, for item C only: mobile/src/components/surfaces/BuildAnimation.tsx, AccountBinding.tsx, TrackedBinding.tsx, OpeningBinding.tsx, SearchBinding.tsx, ReportPageHost.tsx.
- Named fixtures and goldens only, never assertion code: mobile/__tests__/fixtures/surfaces/*.goldens.json, mobile/__tests__/fixtures/account.situations.json, src/tests/fixtures/surfaces/mobile_parcel_*/*.mobile.json, src/tests/fixtures/report-page/props/*.mobile.json.
- Generated slices mobile/src/generated/surfaces/mobile_parcel_*.json only when emit-mobile-surfaces.mjs --check passes at the close (hole 9).
- Descriptors are OUT, not key-level. They carry contract_ref, tables, guards and metering (scripts/surfaces/platform_shared/F16/surfaces/admin_users.descriptor.json). A key-level rule would need its own parser; that is left to a later card.
- The lock tests (src/tests/surfaces/surface-conformance.logic.test.ts and the like) are out.
- Web paths, CSS and docs/specs are out for the trial.
- Records exempt: the prereg-MF file, docs/reports/panels/MF-n.json, docs/reports/red-evidence/MF-n/, .cursor/MCFRONTEND-QUEUE.md, the task file, docs/reports/lanes and docs/reports/reviews.
- Deny list, wins over allow: migrations/**, supabase/**, src/app/api/**, src/lib/**, scripts/lib/**, scripts/steps/**, scripts/seeds/**, scripts/analysis/**, scripts/hooks/**, .husky/**, mcbylaws/**, package files, src/middleware.ts, docs/specs/**, any file under scripts/surfaces/_schema/ and any contracts/ folder.
- SEC_WORDS (rule-lists.mjs:277) is a non-exported const. It is exported, and lightQualify applies lensSet's filter (not docs/, not TEST_ROOT). A match is refused on a marked card, except a named exception.
- Mock line, "Mock: <path under ~/Buildo-scratch> sha256:<12> Approved: RR-NNNN": the launch checks the file exists, the sha matches and the id is of the form RR-NNNN. Approval is recorded, not verified (rule-lists.mjs:120, :737). The reader is injected in tests. The sha pin on a versioned Small Pages artifact is unclear.
- Tests: fixtures are the real Files lines of task-532 (passes) and of 510, 525, 492 and 545 (each refused). Plus a directory entry, a glob entry and a SEC_WORDS entry.
- Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs.

B. The commit-time refusal (about 7,000)
- check-task-files.mjs reads the marker and the lists from the HEAD copy, not the index. It fails closed when the launch cannot be found. It refuses any marker removal.
- For a marked card every staged path must pass allow and deny whatever the Files line says.
- The hook returns 0 on any merge commit (:44-45). Merge commits are left to item D.
- Time cost: launchCommitOf runs git log -S over board history (check-lane-close.mjs:172). Its commit-time cost is NOT VERIFIED; the plan measures it against the cap task-546 re-pins.
- Tests: red = a staged migrations/ file on a marked card whose Files line names it; red = a commit that deletes the marker; red = a commit that edits the deny list.
- Files: scripts/hooks/check-task-files.mjs.

C. The position-based diff check (about 12,000)
- Rule (RR-1114 question 2): a marked card may change only style, layout and named animation values inside an existing component. Those only.
- The check works by syntax position. It allows a change only in these places:
- a JSX className attribute value;
- a JSX style attribute value;
- a value in a named data table of a named constants file (light_path.tables);
- a value in the allowed JSON files.
- It refuses a change to any literal in an import specifier, a call argument, a comparison, an element key, or inside an expect(...) call.
- It refuses any new JSX element, import, hook call, prop, function or key, and any class string that hides content (hidden, opacity-0, sr-only).
- It also scans constants files, so a function or import added there is refused.
- Tests may change only through the named fixtures and goldens. A test file's assertion code is out of the allow list.
- Consequence, stated: a retimed animation value whose pin test (BA1 to BA22 in mobile/__tests__/buildAnimation.behaviour.test.tsx, buildFrame.logic.test.ts and the content test) goes red cannot be re-pinned on the light path. That card falls back. The plan grounder rules whether any named animation value is pinned only through goldens.
- Known limit: a literal in a named table can still change behaviour. The reviewer judges values.
- Tests: planted defects in the FE-15 form. A planted route string, import path, threshold, timer and expect literal each go red. A className change is green.
- Files: scripts/analysis/light-diff.mjs, wired from check-task-files.mjs.

D. The close re-check (about 12,000)
- For a marked card the close checks the lane's own commits (not reachable from the board) and the combined diff of any merge, not merge-base to HEAD. coverageOf diffs L..HEAD (check-lane-close.mjs:183-187) and carries other cards' folded paths. The lane's own board merge is required (:1137) and must not be refused.
- It reads light_path from the range-base table, never the lane's copy. The judge pins only exempt, base_ref, finished_statuses and protected_paths (~:1144). light_path is added to that pinned set.
- The marker is read from baseTask (:1101).
- It refuses on any path failing allow, deny or item C, on a symlink or mode change (mode 120000 or any mode change), and on any non-text file (a .png is not covered by C).
- It refuses a content diff that adds a digit or currency sign outside a value slot, unless the card names it. This is the content-number rule for hole 7 (fe.05, fe.18).
- It refuses a generated slice when emit-mobile-surfaces.mjs --check does not pass (hole 9).
- Added to protected_paths in rule-lists.json: scripts/hooks/check-task-files.mjs, scripts/analysis/light-diff.mjs and scripts/analysis/backlog-lane.mjs, so a full-path lane cannot edit them (hole 13).
- Tests: red = a range adding src/lib/x.ts; red = an evil merge; red = the lane editing light_path in the same commit; green = a lane that merged the board.
- Files: scripts/hooks/check-lane-close.mjs.

I. Animation class, data only (about 3,000; depends on task-540 item A)
- A light animation card may change named values in buildAnimation.ts (BUILD_TIMING, BUILD_PIECE_MOTION, BUILD_ROLLER) and existing keys of BUILD_STAGE_LAYOUT. It may change className and style values in BuildAnimation.tsx. Rows are data in rule-lists.json.
- New pieces, keys, scenes and engine files (buildFrame.ts, buildScene.ts) stay full path (the animation cards 492, 499 and 510 changed them).
- Proof: the five existing test files (BA1 to BA22, buildFrame.logic, buildScene.logic, build-animation-content.logic, buildFrame.property), including the Reduce Motion cases BA2, BA2b and BA20, and task-540's pin run at the commit. This card builds no second pin mechanism. Motion quality is not executable (Spec 08 11.5-FE). The reviewer judges it; his look is optional.
- task-540's REVIEW_FORM does not exist on the board yet, so what cites it cannot be checked against code.

K. Spec text (about 8,000; built last)
- Spec 137 gets a new section 7.8 "The light path": the marker, where the lists are, the allowed classes, the trial and the fall-back. There is one pointer sentence in each of 7.1, 7.2 and 7.4. Spec 08 section 7 gets one dated note that the light review is task-540's single form.
- Whether a Spec-diff N-A line is owed (7.4) is NOT VERIFIED.
- Picture-tuner runs: the rule says a run is a records-only card. It writes into ~/Buildo-scratch, not the repo (scripts/surfaces/report-pictures.ts header :16-17: it writes "never the repo, the database or storage"). Its record goes in docs/reports/lanes/<date>/<lane>/. The database load stays on task-544.
- Files: docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, docs/reports/generated/rule-lists-by-kind.md (generated; the planner checks).

NOT ON THIS CARD
- E, the light plan form: it waits for measured evidence and a ruling. It would edit planGateErrors and PLAN_SEATS (check-lane-close.mjs:766, :843). The per-list plan round and the integration, reality-check and regression seats stay (Spec 08 11.5; both CRITICAL plan findings came from the regression seat).
- F, record drafts: it extends task-541 P3 (not landed), the operator did not ask for it, and recordOk (panel.mjs:30-36) needs a real plan and output. The study's records findings are mostly queue lines, ids and Files misses the orchestrator owns.
- G, commit-time surface and phone tests: RR-0690 decision 9, "9. yes", puts phone tests at commit on their own card. task-546 holds the cap. The time cost is unmeasured.
- H, the chk3 glob widening for src/components/surfaces/** and the FE-46 lock: chk3's config says a new root needs a ruling and a re-measure; the lock path is reserved by dead task-434; it pulls the card under the McFrontend gate and adds ledger friction. The gap is real: chk3 does not cover the web bindings. It waits.
- J, the picture-run verify (report-pictures.ts --verify, with its own test): split out as its own small card. scripts/surfaces/** and src/tests/surfaces/** are McFrontend-protected (mcbylaws/protected-paths.json:20-31). The rules favour splitting. RR-0477 batches items that touch the same kind of file, and keeping J would force a prereg, an MF panel record, a queue row and a McFrontend-Task trailer onto a card that otherwise touches only tool paths. If the operator prefers one card, J's Files must list those records. --verify proves a folder matches its own manifest, not that a picture is right. His look stays the judge.
- The card's own tests are not the report-page tests card of RR-1084, and not the front-end tests RR-1083 hopes will offset the quality loss.
- Web pages, CSS, descriptors, admin and web-login content, sign-in layout tables such as authPage.ts, and any card that is not an exact-file-path phone card.
- Anything with a database step or its own operator question (RR-0477); a new component, binding kind, library or contract (Spec 126:75, fe.46); spec or FE row edits; changing product code so a test passes (RR-1056); the lane tools.

Dependencies
- task-546, then task-540, then task-541 land first (RR-1112, RR-1085). Spec 137 7.4 forbids changing tools a running lane uses, so launch waits for them.
- task-542 runs after this card and must obey item B's deny list when it joins mechanical files.
- This card builds none of tasks 540, 541 or 542 again.

Trial and fall-back
- The first three qualifying light cards each get a background lens-form review after their fold. The single reviewer's ruling and the grounder's still come before the fold (RR-0359). A background finding counts as a miss only when a separate grounder confirms it HIGH or CRITICAL. A confirmed miss pauses the path until the operator rules. Time and quality are measured against RR-1083. Cost: three extra reviews.
- Question for the plan grounder, not decided: what ends the trial if fewer than three cards qualify in a stated period?
- Fall-back: a refusal halts the lane, and the remainder becomes a new full-path card. No tool is built. The Spec 137 7.1 rule (RR-0694) covers a new card that replaces part of a running card.

Size
- About 57,000 characters of diff (A 15,000 + B 7,000 + C 12,000 + D 12,000 + I 3,000 + K 8,000). These are guesses, not measured. One review part. Spec 137 7.1 does not force a split.
- check-lane-close.mjs is 146 KB and its test file is 221 KB, so tests are the larger cost.

Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/light-diff.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/light-diff.logic.test.ts

Text: drafter Sonnet-Drafter-Lightpath (read-only), amended after the ruling of grounder Sonnet-Grounder-Lightpath (~/Buildo-scratch/lanes-20261211/lightpath/DRAFT-LIGHTPATH-final-handback.txt and GROUNDER-LIGHTPATH-handback.txt); its text, not a ruling. The plan is made and reviewed before any lane. Item J (the picture-run verify) is to be registered as its own small card.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (A) A card with "Path: light" whose Files line names a denied entry, a directory entry, a glob entry or a SEC_WORDS entry (migrations/, src/app/api/, a scripts/surfaces/_schema file, docs/specs/, src/lib/, a descriptor, contracts.ts, a lock test, admin or web login content) is refused by backlog-lane.mjs, dry run included, before any write, naming the entry and the rule. A card with only allowed exact paths passes. The fixtures are the Files lines of task-532 (passes) and of 510, 525, 492 and 545 (each refused). Proven red then green.
- [ ] #2 (A) plan-prep review refuses the same card with the same message from the same function. SEC_WORDS is exported and filtered as lensSet filters it.
- [ ] #3 (A) The Mock line is checked for file existence, sha match and an RR-NNNN id through an injected reader. The tests make no read outside the repo.
- [ ] #4 (B) A staged denied path on a marked card is refused by check-task-files.mjs even when the Files line names it. A commit that removes the marker or edits the deny list is refused, because the marker and lists are read from the HEAD copy. It fails closed when the launch cannot be found. A card without the marker behaves as today. The measured commit time is in the plan.
- [ ] #5 (C) The check accepts a className or style value change, and a value change in a named table or allowed JSON file. It refuses a changed literal in an import specifier, call argument, comparison, element key or expect(...), a new element, import, hook, prop, function or key, a class that hides content, and a function or import added to a constants file. Tests change only through the named fixtures and goldens. Proven by planted defects (FE-15 form).
- [ ] #6 (D) The close of a marked card checks the lane's own commits and the combined diff of any merge. It refuses a failing path, a mode 120000 or mode change, a non-text file, an added digit or currency sign in content outside a value slot unless the card names it, and a generated slice whose generator --check fails. A lane that merged the board closes. light_path is read from the range-base table and is in the pinned set. A non-marked card closes as today.
- [ ] #7 (D) check-task-files.mjs, light-diff.mjs and backlog-lane.mjs are in protected_paths in rule-lists.json. The test pins this.
- [ ] #8 (I) A retime of a named value in buildAnimation.ts runs task-540's pin run for the five animation test files at the commit. A value whose pin test needs assertion-code edits is refused on the light path. This card builds no second pin mechanism.
- [ ] #9 Every check named under "The rule of this card" (the validator arms, the registry, report-schema, the page table, the McBylaws McFrontend gate with prereg and panel record) runs on a light card unchanged. A test shows a light card's commit without a prereg or panel record is still refused by the gate.
- [ ] #10 (K) The light path rules appear once, in Spec 137 section 7.8, with one pointer in each of 7.1, 7.2 and 7.4. A text search finds one copy. A picture-tuner run is stated as a records-only card, with the database load on task-544.
- [ ] #11 Nothing of tasks 540, 541 or 542 is built again, and nothing is added that this card does not name (the DoD form of task-538).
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
