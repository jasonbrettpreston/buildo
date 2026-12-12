---
id: TASK-548
title: >-
  TOOLS.SMALL - the small component edit path for phone and web: remove or move
  an existing element, or add a scene, zoom or rotation to an existing
  animation, under machine refusals (RR-1117, RR-1118, RR-1119)
status: DROPPED
assignee: []
created_date: '2026-12-11T20:41:00Z'
updated_date: '2026-12-12T15:10:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-547
priority: high
type: build
project: McIncrement
ordinal: 219210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title (the drafter's): TOOLS.SMALL - the small component edit path for phone and web: one component file, removals and moves of existing elements or a bounded animation edit, behind machine refusals; skips nothing a full card does (RR-1117, RR-1118, RR-1119)

What it brings (stated plainly)
- This card adds refusals. It skips nothing a full card does. The plan gate is unchanged: the per-list plan round, the integration and reality-check seats always, and the regression seat because the Files line names tracked paths (check-lane-close.mjs:766, :843). The output review is task-540's single reviewer. It is not a narrower review.
- It saves no time until the trial's evidence allows a review to be dropped. Time saved is NOT MEASURED.
- It qualifies only rarely. No recent report card was light-eligible whole. For removals, the machine checks catch one narrow thing: that nothing but deletions and moves happened. They do not prove the page is right.
- The web report has no rendered-output golden. The 36 report page goldens (rendered_tree) are the data fed to the renderer, identical across targets; a component edit leaves them unchanged and they cannot show a dropped element. Web removal proof is the hand-built element pin, the AST rule and the jsdom tests. The phone has node-tree goldens that show a removed subtree.
- What the machine cannot see: see item 8 of the remove clause and A9 of the animation clause. His eye and the reviewer judge those.
- Two clauses, never mixed. The card chooses exactly one by a marker line: "Clause: remove" (deletions and moves only; the diff rule forbids all added code) or "Clause: animation" (a bounded edit in the existing animation's files; the diff rule allows added code). The two diff rules differ.
- Removals that are full path: an element that draws a table part cannot be removed here. See concepts and See blueprint are table parts ruled by fe.69 (136_mcfrontend_handbook.md:238). Removing them needs the fe.69 row amended and the table part removed (the page table, which is schema, RR-1115), so it is full path. The three table arrangement points of his mock review (the New Builds heading, Option 8 shown as 7, lot size after all options) do not ride this card; the page table is schema and full path (RR-1115). Mock point 17 (lot size after all options) is one existing value, after_option, on lot_size and lot_size_entered (core.ts:911-923); it is a one-value full-path card. Ad sections are under the ad contract (R-34, core.ts:308 and :990): never.
- Mock point 24 (remove the wordmark on the phone) fits the remove clause: the wordmark is a screen content key (build.wordmark), not a table part (ReportBinding.tsx:856).

Type: build. Task number, lane label, project and milestone come from the orchestrator. Order: after task-546, task-540, task-541 and the light card (task-547), before task-542.

Where drawing-code edits go: edits to the existing animation's drawing code (mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts and src/components/surfaces/web/sampleScene.ts) go on this card's animation clause (RR-1119); they are not on the light card.

Rulings, verbatim, with ids
- RR-1109, RR-1110, RR-1111, RR-1112 and RR-1114 as quoted on the light card, including RR-1114: "it still needs to adhere to the standards for a schema page and the surfaces etc. let's do it".
- RR-1115, operator: "Yes the schema needs to full path - but changes to the repor tin the phone or the web - should be able to take that light path correct".
- RR-1116, operator: "LEt's ground this as 2 tasks Light and middle path for phone and web and includes the report, animation, loading - other small pages".
- RR-1117, operator: "small components - I just want to ensure that animation changes, re-drawing main images or side images are in the light path - correct?" The question put to him (the orchestrator's words): "Replace the middle path card with this 'small component edit' rule, as the second task?" (one existing component file, no new file, no new data read, no new field; only removals or moves of existing elements; the stored page pictures show the same values before and after; one reviewer and his eye). Ruled: the second task is the small component edit rule, in place of the middle path. He wants animation changes and re-drawing the main images and the side images to be in the light path.
- RR-1118, operator: "The middle path or the light path adding a scene to an animation for the loadin adding a zoom or a rotation etc this should be a light or middle path but adding a new animation would be the full path." Ruled: adding a scene to an existing animation for the loading screen, or adding a zoom or a rotation and the like, is light or middle path work. Adding a new animation is full path.
- RR-1119, operator: "The thing abut the drawing code is we can see if it errors because we run it right away.. it should be included". Ruled: changes to the animation's drawing code are included in the lighter paths, because an error shows at once when it is run. The orchestrator's Reading is that this is met by this card's animation clause; whether he means the light card itself is not settled by his words.
- RR-0477, operator: "Keep anything with a database step or its own operator question on its own card."
- RR-0359 (the 2026-11-21 entry), operator: "That's ridiculous to fold before the grounder review - the focus is on getting it right".
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it".
- Rules: Spec 126:74 and :75, fe.18, fe.31, fe.45 and Spec 128:56 (animation is client-side), fe.69, Spec 137 7.1, Spec 08 11.5-FE.

THE RULE OF THIS CARD, from RR-1114: a small card still adheres to the standards for a schema page and the surfaces
The same checks as the light card apply unchanged, with the same path:line cites: the surface validator arms (surface-validate.mjs:38-43, :72; screen-checks.mjs:514), propsProblems (screen-checks.mjs:358), SV-PAGE (:409-514), generate-surface-registry --check (.husky/pre-commit-checks.sh:31), report-schema.mjs --check (:35; gates RS-0 to RS-9 and RS-11; there is no RS-12, proof-slices.json:12), rule-lists.mjs page --check (:37), assertPage and buildPage (core.ts:950, :631), the report locks, REPORT_RENDERER_PIN (surface-conformance.logic.test.ts:42), and the McBylaws McFrontend gate (.husky/pre-commit-checks.sh:12) with prereg, MF panel record, queue row and McFrontend-Task trailer (cite-arms.mjs:83, panel.mjs:30, gate.mjs:583). This card edits none and switches none off.

ITEMS, REMOVE CLAUSE ("Clause: remove"; tests first, red then green; sizes are guesses)
1. Marker "Path: small" and "Clause: remove". Files: exactly one component file (the one named), the named golden files, the named test files and the records. No other source file. Exact paths only.
2. The card carries an "Elements:" block bound by the Plan hash. One line per element to remove or move: file, enclosing function, testID or key or role, and its flags (interactive yes or no, carries text yes or no). The check requires the set of removed or moved elements to equal this list.
3. Diff rule on the one component file. After whitespace normalisation, every added line must also be a removed line (a move or a re-indent). Zero new lines of code. This forbids a new import, hook, state, field, data read, file or condition.
4. AST rule. Every deleted range must be a whole element expression (a JSX element, or a node(...) call in a children array or a spread), or an import specifier or const declaration that became unused as a result. A deleted or moved IfStatement, ConditionalExpression, && or || or ??, early return, .filter, .map or switch is refused unless it lies wholly inside a named element. A move is allowed only among siblings of one children array. Size cap: no more than 60 changed lines in the component file (the planner may set a different number; it must be written in the card).
5. Phone proof. The before-golden with the named subtrees deleted must equal the after-golden exactly, for every golden of the surface. Any other leaf change is red. The goldens are regenerated only by the generator (REPORT_PROPS_WRITE). Phone goldens: src/tests/fixtures/report-page/props/*.mobile.json (14 files, asserted by mobile/__tests__/reportScreens.golden.test.ts; each holds the whole node tree, so a removed node shows as a deleted subtree), mobile/__tests__/fixtures/surfaces/*.goldens.json (7) and src/tests/fixtures/surfaces/mobile_*/ (about 8 states each). The phone ReportBinding.tsx draws data nodes (node('Text', ...)), not JSX, and has no pin.
6. Web proof. REPORT_RENDERER_PIN (surface-conformance.logic.test.ts:42-90) covers only three web files: ReportPage.tsx { C-2b 131, C-8 294 }, ReportView.tsx { 13, 41 }, ReportPageToggles.tsx { 8, 10 }. It is exact both ways, so a removal turns it red until the numbers are lowered. The numbers in REPORT_RENDERER_PIN may change only as numeric literals under the named file keys, only downward, and old minus new must equal the count N written on the card. Never up. Any other change to that test file is red. The card states plainly that the web has no rendered-output golden, so web removals rest on this pin, the AST rule and the jsdom tests (for example report-page.ui.test.tsx). Whether to add a jsdom text-content listing before and after is the planner's call; its cost is NOT VERIFIED. Web small pages and the landing sample do have node-tree goldens (src/tests/fixtures/surfaces/web_*/*.web.json).
7. Test edit rule. Test files change only on lines that name a removed element's testID, key, role or content key, or a destructuring index it shifts (reportScreens.golden.test.ts:549 destructures [wm, row, addr, glance] = kidNodes(cover), so removing the wordmark forces a named test edit). Any other changed line is red. Residual: a weakened assertion on those lines passes; the reviewer reads the test diff against the Elements block.
8. Refusals on removed elements (a heuristic floor; the machine cannot see meaning). A removed subtree is refused unless the card names it, if it contains any of: a content key of the protected honest-state words (pending.*, summary.not_evaluated, bylaw.value.not_evaluated, legal.*, sponsored*, "(estimate)", "At least", footer.legal); any table part (a <T p=...> or a part-driven node); an aria-label, accessibilityLabel, role, alt, sr-only, aria-hidden or min-h-[44px] class; an onPress, onClick, href, Pressable, Button or link; an identifier matching entitle, paid, plan, quota, sponsor, ad_, legal, disclaimer, estimate, pending or ne. Naming it means the flag in the Elements line, and the reviewer then reads it. What the machine cannot see: a removed element that carried an honest-state text through a variable, a legal line or the sponsored label in a shared helper, a paid-state wall, an accessibility label supplied by a parent, a touch target made by a parent wrapper, and whether removing the element strands the user (for example the only way to open a sheet). These are the reviewer's.
9. Collisions with rulings: as stated in "What it brings". An element that draws a table part cannot be removed here (Spec 126:74, FE-67); See concepts and See blueprint (fe.69, gallery: true, BP.n on Options 1 to 4 and 8) need the fe.69 row amended and the table part removed: full path. A button's removal is in scope only with the interactive flag and the reviewer. Ad sections: never.
10. The page-table points do not ride this card (RR-1115).
11. Same refusals as the light card: launch, every commit (the marker read from the HEAD copy), close (combined diff, lane's own commits), pinned lists, protected_paths for the new script small-diff.mjs, no non-text file, no mode change. The McFrontend gate applies unchanged (RR-1114). No RS-12 claim.
12. Review form: within the rules as they stand (see "What it brings"). Output: task-540's single reviewer, plus his eye (optional, recorded when given; open, see below).
13. Size: about 57,000 characters of diff, a guess: small-diff.mjs AST and line-multiset checks 15,000; golden subtree compare 5,000; pin-down check 4,000; test-edit scope 5,000; Elements parser 3,000; spec text 5,000; about 20,000 of tests. One review part.
14. Fit: the second of exactly two cards. It depends on the light card landing first (marker, lists, close re-check, AST parser). No third card is forced by any rule.
15. Trial: the same as the light card. Every marked card gets the background lens review until three qualifying cards have each had it. No clock. A confirmed HIGH or CRITICAL miss pauses the path until he rules.
16. Not on the remove clause: any new element, text, class beyond a move; any change to a condition; data files; the table; the pictures; engine files; animation changes beyond the light card.

ITEMS, ANIMATION CLAUSE ("Clause: animation")
A1. Scope. Existing animation only: a scene, a zoom, a rotation or a similar beat added to the loading animation that exists (mobile) or the landing sample (web). A new animation is full path (RR-1118).
A2. Files: the named files only, chosen by the card from mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/components/surfaces/BuildAnimation.tsx, src/components/surfaces/web/sampleScene.ts and src/components/surfaces/web/LandingSampleAnimation.tsx; and the named test files and records. The card names which of these it uses.
A3. Machine refusals on the product files:
- no new file;
- no new import specifier (AST);
- no use of fetch, XMLHttpRequest, WebSocket, require, dynamic import, Date.now, Math.random, performance.now or storage, which are absent from both engine files today (grep count 0);
- no new React hook call;
- no new exported component;
- no new top-level exported table object unless the card names it;
- the export list of BuildAnimation.tsx unchanged;
- no new route, mount or host edit (the host files are not in Files).
- In sampleScene.ts, which reads report numbers (sceneOptionsOf, :22), the "no new data read" refusal must hold.
A4. The machine line between a scene, zoom or rotation added to an existing animation and a new animation: all of A3, plus no new component file, no new route or mount, no second timing master (no new STORY_MS or second sceneAt), the same stage host. If any is violated, it is a new animation and goes full path.
A5. Reduce Motion and the end frame. BA2, BA2b, BA20, BA16 to BA22, F16 and F29 are frozen: byte-identical to the base, no pair edits. The still cover and the end frame stay equal to the report's cover as the tests pin them.
A6. Tests first. A new scene comes with its own pin test, written first and shown red (red evidence). The machine tells new assertions from existing ones by test-file diff: every existing it( ) and describe( ) block is token-identical to the base, except pair-checked literals in the named pin tests (the light card's 12c); every addition is a whole new it( ) block (or one new test file named on the card), each with at least one expect, none with .skip, .todo or .only, each naming the new scene or beat id from the card. A new pure function also needs one fast-check property in buildFrame.property.test.ts (standards section 5, as the file's header says).
A7. Marks. The card names any pinned mark it moves (the light card's 12e). Moving the end frame is refused.
A8. Size cap: set by the planner and written on the card (changed non-test lines in the named files). I recommend 150.
A9. What the machine cannot see, and only the reviewer and his eye judge: whether the motion looks right, the timing feel, ease, overshoot, whether a zoom or rotation is smooth or jarring, and whether the new beat matches his intent (Spec 08 11.5-FE). The pins prove only that existing values and the end frame are unchanged, and that the new beat has its own test.
A10. Review form: the plan gate unchanged, the regression seat required (tracked files), the single reviewer, his eye optional.
A11. Size of the animation clause: about 25,000 on top of the remove clause (AST bound check about 10,000, test-diff tell-apart about 8,000, tests about 7,000), so about 82,000 in all, two review parts at most (a guess). The clause shares the light card's parser and pair check.
- His reason, as part of the proof (RR-1119): the changed animation is run at once. The five animation test files and the property test run at the station, and at the commit where task-540's pin run (item A) names them (NOT VERIFIED which run at the commit: the phone jest tests run at pre-push, .husky/pre-push-checks.sh:13), and his look at the running animation. An error in the drawing code shows when it is run.

Two points still with the operator (open, not ruled)
- (i) Whether his look at the built page is optional for a small card. RR-1114 answer 4 covers the light card only. Recommended reading: yes, optional, recorded when he gives it. A wrong yes: errors of position reach him later; the machine cannot see them.
- (ii) Whether a main or side picture re-draw is a records-only job, with the load done as today. Recommended reading: yes. The tuner set changes in his page, report-pictures.ts writes the stills outside the repo, and he loads them in the admin library (task-544, a database step, RR-0477). The repo diff is empty. A re-draw that moves side labels changes report-side-labels.json, which is full path.

NOT ON THIS CARD
- A new animation (a new component, route, mount or story of its own), a ninth option, a second timing master: full path.
- Any new element, text or class on the remove clause; any change to a condition; data files; the page table; pictures; engine files on the remove clause.
- A removed table part, an ad section, a sign-in or payment element.
- The earlier removed items, the middle path (RR-1117), the front-end tests RR-1083 hopes will offset the quality loss.

Dependencies
- task-546, task-540, task-541 and the light card land first. It reuses the light card's marker, lists, close re-check and AST parser, and the pair check (12c).
- It runs before task-542.
- It builds none of tasks 540, 541 or 542 again.

NOT VERIFIED (for the planner to confirm)
- Whether a TypeScript parser is available to the close for the AST rules and the token-level pair check.
- Whether the close can run tsx tools, and the commit-time cost of the new checks.
- task-540's REVIEW_FORM and pin run, and task-541's blocks (not on the board).
- Whether the phone locks C-8m and C-9m also count elements (the surface-conformance header names them).
- Whether report-page.ui.test.tsx or other web tests name the elements likely to be removed.
- The cost of a jsdom before-and-after text listing for the web.
- Whether any unused content key (for example build.wordmark after a removal) is refused by a check.
- The share of animation work in task-545 beyond its Files line.
- Which web tests pin sampleScene.ts TIMING beyond web-landing.ui.test.tsx and report-no-maths.logic.test.ts.
- That every pin test needing a pair check lives in the five files named in the light card's 12c.
- Whether adding a piece row leaves a hidden count pin.
- All size guesses, and the lane guard.

Files: scripts/analysis/small-diff.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, src/tests/backlog/small-diff.logic.test.ts, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts

Text: drafter Sonnet-Drafter-Lightpath (read-only), after the rulings of grounder Sonnet-Grounder-Light-Middle (three hand-backs) and, before them, Sonnet-Grounder-Lightpath and Sonnet-Grounder-Light-Report; files in ~/Buildo-scratch/lanes-20261211/lightpath/ (DRAFT-FINAL-LIGHT-SMALL-handback.txt, GROUNDER-LIGHT-MIDDLE-handback.txt, GROUNDER-LIGHT-SMALL-handback-2.txt and -3.txt). Its text, not a ruling. The plan is made and reviewed before any lane.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (1) A card with "Path: small" and not exactly one "Clause: remove" or "Clause: animation" line, or whose Files names more than one component file, a glob, a directory or a path outside the named component file, the named goldens and tests and the records, is refused at launch (dry run included), at commit and at close.
- [ ] #2 (remove, 2) A removal or move not in the card's Elements block, or an Elements line with no matching change, goes red. The set of removed or moved elements must equal the block.
- [ ] #3 (remove, 3) After whitespace normalisation any added line that is not also a removed line goes red; a new import, hook, state, field, data read, file or condition goes red.
- [ ] #4 (remove, 4) A deleted range that is not a whole element expression (or an import specifier or const that became unused), a deleted or moved IfStatement, ConditionalExpression, && or || or ??, early return, .filter, .map or switch outside a named element, a move across children arrays, and more than the card's stated cap of changed lines each go red.
- [ ] #5 (remove, 5) Phone: the before-golden with the named subtrees deleted equals the after-golden exactly for every golden of the surface; any other leaf change goes red; goldens come only from the generator.
- [ ] #6 (remove, 6) Web: REPORT_RENDERER_PIN may change only as numeric literals under the named file keys, only downward, with old minus new equal to the count N on the card; an increase or any other change to surface-conformance.logic.test.ts goes red. The card text states that the web has no rendered-output golden.
- [ ] #7 (remove, 7) A test file changes only on lines that name a removed element's testID, key, role or content key, or a destructuring index it shifts; any other changed line goes red.
- [ ] #8 (remove, 8) A removed subtree holding a protected honest-state key, a table part, an accessibility or touch-target marker, an interactive handler or a listed identifier is refused unless the Elements line names it with its flags (planted case each).
- [ ] #9 (remove, 9) An element drawing a table part (See concepts, See blueprint, any gallery part) or an ad section cannot be removed on this card; planted case each.
- [ ] #10 (animation) A card with "Clause: animation" is refused on: a new file; a new import specifier; a use of fetch, XMLHttpRequest, WebSocket, require, dynamic import, Date.now, Math.random, performance.now or storage; a new React hook call; a new exported component; a new top-level exported table object not named by the card; a changed export list of BuildAnimation.tsx; a new route, mount or host edit; a second timing master. A planted case each.
- [ ] #11 (animation) The frozen tests BA2, BA2b, BA20, BA16 to BA22, F16 and F29 are byte-identical to the base. In the named pin tests a literal changes only as an (old, new) pair of a value changed at the same path in the data diff. Every existing it( ) and describe( ) block is token-identical to the base; every addition is a whole new it( ) block (or one named new test file) with at least one expect, no .skip, .todo or .only, naming the new scene or beat id. A moved pinned mark is refused unless named; moving the end frame is refused.
- [ ] #12 (animation) A new scene's pin test is shown red first (red evidence). A new pure function comes with one fast-check property in buildFrame.property.test.ts. The card states its changed-line cap.
- [ ] #13 Same refusals as the light card: launch, every commit (HEAD copy of the marker), close (lane's own commits and the combined diff of any merge), pinned lists, small-diff.mjs in protected_paths, no non-text file, no mode change. Every check under "The rule of this card" runs unchanged; a small card commit without a prereg or panel record is still refused by the gate. No text claims RS-12.
- [ ] #14 The card text states plainly that it skips nothing a full card does, that the web has no rendered-output golden, what the machine cannot see, and which removals are full path (fe.69 and the page table); it lists the two points open with the operator and does not rule them.
- [ ] #15 Nothing of tasks 540, 541 or 542 or of the light card is built again, and nothing is added that this card does not name (the DoD form of task-538).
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12: DROPPED under RR-1127 (operator, verbatim: "one card - thoughts on one grounder for the plan as well.  Over kill?"). Its scope (remove, move or reorganize existing elements; a scene, zoom or rotation added to an existing animation; drawing code edits) is in task-547, the one light path card (RR-1120).
<!-- SECTION:NOTES:END -->
