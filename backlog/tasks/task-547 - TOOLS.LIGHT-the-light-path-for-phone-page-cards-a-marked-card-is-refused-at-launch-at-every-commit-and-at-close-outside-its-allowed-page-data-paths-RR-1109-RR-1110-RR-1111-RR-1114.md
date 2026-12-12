---
id: TASK-547
title: >-
  TOOLS.LIGHT - one light path for phone and web page fixes: no plan review, one
  final output check, refused off an allow list (RR-1109 to RR-1130)
status: BUILT
assignee:
  - '@lane-mctools547'
created_date: '2026-12-11T20:00:00Z'
updated_date: '2026-12-12T17:49:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-541
  - TASK-540
references:
  - docs/reports/reviews/task-547/GROUNDER-PLAN.md
  - docs/reports/reviews/task-547/TRIAGE-PLAN.md
  - docs/reports/reviews/task-547/seat-integration-1.md
  - docs/reports/reviews/task-547/seat-reality-check-1.md
  - docs/reports/reviews/task-547/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-12/mctools547/REPORT.md
  - docs/reports/lanes/2026-12-12/mctools547/GROUNDER.md
  - docs/reports/lanes/2026-12-12/mctools547/TRIAGE.md
priority: high
type: build
project: McIncrement
ordinal: 218210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings (stated plainly)
- A card marked "Path: light" skips the plan stage: no planner, no plan lens round, no seats, no plan grounder, no plan triage, no fold check, no plan refresh. It keeps one final grounder check on the output (the single review form task-540 built), the commit hooks, the station suite and his look on the phone.
- It is refused at launch, at each code commit and at close unless every changed path is on one allow list and off its not list. Anything off the list goes to the full path.
- Qualifies, phone and web, the report included: look, wording, animation values and piece rows; removing, moving or reorganizing existing elements in a component; a scene, zoom or rotation added to an existing animation; edits to the existing drawing code; the words of an existing report text in page-text.json, regenerated, behind the words guard (RR-1130).
- Never on this path: schema, database, API, engine, legal text, a new animation, a new component; a new, split, removed or re-ordered report text or section, options, the lot-view carousel, ad spaces (RR-1115; RR-1130 as the grounder ruled).
- Time saved is NOT MEASURED. On two large report cards the plan stage was 55% and 69% of elapsed time (the grounder's reading of commit times, waiting included). This card times its first three uses.
- This one card replaces the earlier heavy drafts of task-547 and task-548 (task-548 is dropped into it, RR-1127). It builds no AST parser and no hand-kept list except the allow list in scripts/analysis/rule-lists.json.

Type: build. This card is tooling and itself runs on the full path.

Rulings, verbatim, with ids
- RR-1115, operator: "Yes the schema needs to full path - but changes to the repor tin the phone or the web - should be able to take that light path correct"
- RR-1117, operator: "small components - I just want to ensure that animation changes, re-drawing main images or side images are in the light path - correct?"
- RR-1118, operator: "The middle path or the light path adding a scene to an animation for the loadin adding a zoom or a rotation etc this should be a light or middle path but adding a new animation would be the full path."
- RR-1119, operator: "The thing abut the drawing code is we can see if it errors because we run it right away.. it should be included"
- RR-1120, operator: "task 548 should include add a scen, zoom or rotation animation, drawing code as well as reorganzise - why a new list - the last thing we need is more issues closing - has to be simple but effective - not cumbersome and more problems..."
- RR-1121, operator: "Maybe you dont understand the objective we are trying to improve efficiency not creating complex taks that dont work and slow things down even more - that is the opposite of the objective - needs things that work - maintain quality but also actually get tasks done. creating new lists or checks that dont fulfill a purpose or protect quality then are adding to what we are trying to remove.  The key principles must be maintained - ie schema's etc. this is not an exercise in creating bloat or checks that dont do anything"
- RR-1126, operator: "I think we still need a grounder check on the output or something for a code change - that is cheap isnt it. One path with a final grounder"
- RR-1127, operator: "one card - thoughts on one grounder for the plan as well.  Over kill?" The grounder ruled no check before the build: the final grounder is given the card's intent, its Files line and the rulings it quotes.
- Pending the operator (RR-1127 asked, he has not ruled): whether a light card also needs a plan grounder. This card builds the grounder's ruling (none). If he answers yes, the marked-card early return in planGateInner keeps the GROUNDER-PLAN.md check and its seat lines, and nothing else changes.
- RR-1128, operator: "1. y 2 y 3?  - are we talking about the lane here - what lane would this run?" Ruled yes: the first three light cards are timed and a defect he reports pauses the path; a station pass is required before a light card closes. Item 3 was answered by RR-1129 (not yet) and RR-1130 (report changes in a safe way): row-labels.json stays off; report-presentation.json is admitted only as the generated copy of page-text.json, behind the words guard.
- RR-1129, operator: "No yet. How does this impact our phone path fixes? Can they use the light path now?"
- RR-1130, operator: "report chnges need to be apart of the light path in a safe way" Ruled by the grounder (GROUNDER-RR1130-REPORT-WORDS-handback.txt): a words-only edit of an existing report text is light with one guard; structure, order, new or split texts, options, the carousel and ad spaces stay full path (RR-1115).
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it"

The design, as the grounder ruled it (Sonnet-Grounder, hand-backs GROUNDER-SHORT-ONE-CARD-handback.txt and GROUNDER-SHORT-POINT8-handback.txt in ~/Buildo-scratch/lanes-20261211/lightpath/; the planner re-reads every cite)
- One marker line "Path: light" in the card's Description. One function in scripts/analysis/rule-lists.mjs, called at launch (dry run included), at each commit that stages code (scripts/hooks/check-task-files.mjs; the close judges again a lane's own edit of the marker or the table) and at close (scripts/hooks/check-lane-close.mjs), on the card's changed paths only. An unmarked card behaves as today.
- Every Files entry is an exact file (no directory, no glob). Every changed path is on the allow list and has status M, never A, except the records a lane writes.
- The allow list (key light.allow in scripts/analysis/rule-lists.json, checked against the tree): mobile/app/(app)/parcel-tool/**, mobile/src/components/surfaces/**, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/*.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts; src/components/report/*.tsx, src/components/surfaces/web/**, src/app/(maxbld)/parcel-tool/page.tsx, SearchPageClient.tsx and [parcelId]/**; scripts/surfaces/**/*.content.json; light.not refuses inside those trees (sign-in, payments, legal text, account deletion, shared guards): mobile/src/constants/contracts.ts (the mirror of docs/specs/_contracts.json), mobile/src/constants/authPage.ts, mobile/app/(app)/parcel-tool/delete-account.tsx, the content files web_login, web_p* (plans, privacy), web_t* (terms), web_checkout_* and web_account_delete, the *.infra.test.ts guards in src/tests/surfaces, the *.lint.test.ts and *.coverage.test.ts guards in mobile/__tests__, surface-goldens.ts and the *-fixture.ts helpers in src/tests/surfaces, and the golden folders src/tests/fixtures/surfaces/web_p* and web_t*; scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/mobile-theme.json, scripts/surfaces/_schema/web-theme.json; the generated outputs their writers produce (mobile/src/generated/surfaces/*.json, mobile/global.css, mobile/theme.rnr.generated.js, src/lib/surfaces/web/theme.generated.json, src/tests/fixtures/surfaces/**, src/tests/fixtures/report-page/**, and, only through the words guard, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json); tests under mobile/__tests__/** and src/tests/surfaces/** (less the guards and helpers on light.not); the lane's records, any status (light.records: docs/reports/lanes/**, docs/reports/reviews/**, docs/reports/panels/MF-*.json, docs/reports/red-evidence/**, backlog/**, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-*-*.json). Everything else is refused: descriptors, other schema files, src/lib/**, src/app/api/**, migrations/, supabase/, scripts/surfaces/*.mjs and *.ts (the checkers and generators), scripts/analysis/**, scripts/hooks/**, docs/specs/**, mcbylaws/**.
- Launch: a marked build card needs no plan evidence (one early return in the plan gate, keyed to the marker and the qualifier).
- Close: the single-form GROUNDER.md as today, and, new, a STATION.pass whose sha is in the lane range with no covered path changed after it (reuse stationProblem). Phone files get no typecheck or tests at commit, only in the station suite, so the close demands a STATION.pass of the right form and place (the machine does not prove the suite ran; RR-1119). The close's no-plan-output line (check-lane-close.mjs:907) is waived for a card marked at its launch commit.
- One guard on report words (wordsOnly, scripts/analysis/rule-lists.mjs; at commit and at close): in page-text.json the key set of texts is unchanged ($comment is ignored), each changed value is a non-empty string, no changed key matches legal, sponsored, not_evaluated or pending, and the {token}s of each changed value are the same before and after; the same key rule runs on every changed *.content.json (a key added, removed or changed); report-presentation.json is unchanged outside page and its page equals page-text.json texts; report-v2.decl.json is unchanged apart from provenance.inputs_sha256_16, which moves only with page-text.json; web_landing.sample.json changes only with page-text.json. Words commits touch scripts/surfaces/**, so the McFrontend prereg, queue row and panel record apply.
- The reviewer's prompt for a marked card (scripts/analysis/backlog-brief.mjs) tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and names this path's risks.
- Kept unchanged: every pre-commit check, chk3, the surface validator, the Files-line check, the station suite, the McFrontend gate (prereg, queue row, panel record). The pin in src/tests/surfaces/surface-conformance.logic.test.ts stays exact both ways.
- Not on this card: the picture tuner (a re-draw changes no repo file), Spec 08, tasks 540, 541 and 542.

Settled by the planner: the scheduled fold skips a card with no GROUNDER-PLAN.md (backlog-fold.mjs:809-821), so backlog-fold.mjs does not change; the McFrontend records stay as they are.

Text: orchestrator, from drafter Sonnet-Drafter (DRAFT-SHORT-ONE-CARD-handback.txt) as corrected by the grounder's ruling. Nothing here is an operator ruling except the quoted lines.

Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A card marked "Path: light" whose Files line holds a directory, a glob, a path off the allow list or a file with status A (records excepted) is refused at launch, the dry run included. A qualifying card passes. Fixtures are real past Files lines with one planted case each; web_terms.content.json and scripts/surfaces/surface-validate.mjs must be refused.
- [x] #2 The same function refuses at each commit that stages a path under src, scripts, mobile or migrations, and at close, on the card's changed paths only (a lane's own edit of the marker or the table is judged again at close against the launch commit and the board). An unmarked card behaves as today.
- [x] #3 A marked build card launches with no plan evidence. Its close needs the single-form GROUNDER.md as today and a STATION.pass whose sha is in the lane range with no covered path changed after it.
- [x] #4 A light card's report words change that fails wordsOnly is refused at commit and at close: a key added or removed, a value that is not a non-empty string, a changed key matching legal, sponsored, not_evaluated or pending (in page-text.json and in any changed content.json), a changed {token}, report-presentation.json changed outside page or not equal to page-text.json, a report-v2.decl.json change beyond provenance.inputs_sha256_16, or the decl hash or the landing sample moved without page-text.json. Real fixtures: 879ad714b passes (its $comment edit is ignored); 96476e9fc (key added) and 8d48be5c0 (not_evaluated) are refused; a planted case for each other refusal. A changed digit is not refused here; the station digit audit (admin-report-preview-live.logic.test.ts, DIGIT_TEXTS) holds it.
- [x] #5 The reviewer's prompt for a marked card tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and to say where it does not match. It names the path's risks: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent; a new animation, as against a scene, zoom or rotation added to an existing one (RR-1118).
- [x] #6 Every pre-commit check, the station suite and the McFrontend gate still run on a light card; a light commit without their records is refused as today.
- [x] #7 The key light is read from the board's table at close (the pin object, check-lane-close.mjs:1409), so a lane cannot widen its own list; it is not added to the equality list at :1310.
- [x] #8 Spec 137 7.1 names where the orchestrator records, from commit times, the elapsed time launch to fold and the output review time of the first three light cards beside the last ten page cards (~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt), and that a defect the operator reports on a light card pauses the path until he rules. The figures are written after each of those folds, not at this card's close.
- [x] #9 One short paragraph in Spec 137 section 7.1 states the rule. Nothing else is added to the specs.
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
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-547-v3: TOOLS.LIGHT. One light path for phone and web page fixes: a card marked "Path: light" has no plan stage, keeps the single-form output review, is refused at launch, at each code commit and at close unless every changed path is on one allow list and off its not list, and may change the words of an existing report text behind one words guard (RR-1109 to RR-1130).

**Board HEAD:** fb477afeaa7c7730a2239d590d64468c7a5ad71e. Every cite below was re-read at this head. The board head is now d63a5916d; since fb477afea only the card has changed. B0 re-reads every cite at the lane base.

**v3** folds plan review round 1 as ruled by grounder Sonnet-Grounder-547-Plan (docs/reports/reviews/task-547/GROUNDER-PLAN.md): every CONFIRMED fold, word for word where the grounder gave words. v2 folded RR-1130 (GROUNDER-RR1130-REPORT-WORDS-handback.txt, kind (a)).

**Card:** type build. Lane mctools547, label LANE-RECORDS, milestone m-3. This card runs on the full path and is not marked.

**Review form:** REVIEW_FORM is 'single' (scripts/hooks/check-lane-close.mjs:583). The lane makes in-out-single.txt; one reviewer is launched through `backlog-brief.mjs --reviewer`; a fix after Reviewed needs FIX-CHECK.md.

**Files line:** the card's line, unchanged (trap 10). backlog-fold.mjs, backlog-next.mjs and their tests are not on it. scripts/analysis/backlog-lane.mjs stays listed and unchanged; a listed path that is not staged is allowed.

Ids claimed: none

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

## 0. Rulings (copied with rule-lists.mjs quote)
Ruling: RR-1115 "schema needs to full path"
Ruling: RR-1118 "adding a new animation would be the full path"
Ruling: RR-1119 "we run it right away"
Ruling: RR-1120 "has to be simple but effective"
Ruling: RR-1121 "The key principles must be maintained"
Ruling: RR-1126 "One path with a final grounder"
Ruling: RR-1127 "thoughts on one grounder for the plan as well"
Ruling: RR-1128 "1. y 2 y 3?"
Ruling: RR-1130 "report chnges need to be apart of the light path in a safe way"

- RR-1129 keeps row-labels.json off the list. report-presentation.json is admitted only as the generated copy of page-text.json, behind the guard.
- RR-1115 stands: report structure, order, new or split texts, options, the carousel and ad spaces stay full path.
- Pending the operator (RR-1127): whether a light card also needs a plan grounder. This card builds the grounder's ruling (none); the card says what a yes changes.

## 1. What the code does today (settled by reading)
1. **Launch.** The launch path is backlog-lane.mjs:95-100, then planGateAt (check-lane-close.mjs:1144), planGateErrors (:992) and planGateInner (:996), for build or fix cards, dry run included.
   - A build card with no plan evidence is refused at :1016, :1052, :1086 and :1040-1043. One early return is needed.
   - backlog-next.mjs --lanes calls the same gate (:76).
   - The fold's waitingCards (backlog-fold.mjs:809-821) skips a card with no GROUNDER-PLAN.md (:814). plan-prep refresh never runs for a light card, and backlog-fold.mjs does not change.
   - planBoundAt returns bound false (:1656), so the lane guard's N1 rule is inert for a light card.
2. **Close.** The single form goes through singleClose (:920). Line :907 refuses "no plan-stage lens output" when planOnBoard (:1361) is false and there is no plan-*.txt. scenario() hides this by always writing plan-code-review.txt (test :195; refusal at :270).
3. **Allow list.** Every glob was run against git ls-files at the head.
   - Sign-in, payment, legal, account-deletion screens and the shared test guards fall outside the narrowed allow trees or are on light.not.
   - The two server actions fall outside the narrowed web allow.
   - mobile/global.css and mobile/theme.rnr.generated.js are the outputs of mobile-theme.json (emit-mobile-theme.mjs:27-28).
   - Glob form: matchesAny (mcbylaws/paths.mjs:77-107), as the table's `exempt` key uses.
   - Status A is found from git ls-files at launch, `git diff --cached --name-status --no-renames` at commit, and `git diff --name-status --no-renames <merge-base> HEAD` plus staged at close.
4. **One code path.** The three callers each build `[{status, path}]` and call `lightErrors` (rule-lists.mjs).
5. **McFrontend cost.**
   - It applies only when a commit touches the `frontend` list (mcbylaws/protected-paths.json:20-31). A report words change always does.
   - The cost: the queue row on the board at launch and BUILT after the fold; prereg-MF-n-1.json and docs/reports/panels/MF-n.json (recordOk, panel.mjs:30-35) in one records commit; all three on the Files line.
   - The panel record's plan field reads "Path: light, no plan review (Spec 137 7.1)".
   - Nothing on this card makes this cheaper.
6. **Report words (RR-1130).**
   - page-text.json `texts` holds 253 string keys. report-presentation.json `page` holds the same 253 keys, in order, with equal values; `page` is read at scripts/surfaces/_schema/seed-report-v2.mjs:727.
   - `seed-report-v2.mjs --write` writes four files (:615-617, :742). The full regeneration order is in Spec 137 7.1. A words change moves only `page` and decl `provenance.inputs_sha256_16`. The rulings and catalogue-fields files are rewritten byte for byte, so a no-op write is no change. seed --check and report-schema --check pass at the head.
   - Five past words commits (879ad714b, cce73f342, bc0f6a0b3, 99be00926, 8d48be5c0) each changed: page-text.json; report-presentation.json; the decl hash; scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (written by report-page-capture.ts:56, :250); fixtures under src/tests/fixtures/report-page/** and src/tests/fixtures/surfaces/report/**.
   - None touched docs/reference/maxbld-report-v2-*. 127-surface-registry.md is generated only from surface-census.json and the database schema, so the records glob is narrowed.
   - 96476e9fc adds the key `view.storeys`: it is the real "key added" refusal case.
   - 879ad714b is the passing fixture: three words changes and the decl hash.
   - Of the other four, only 8d48be5c0 (summary.not_evaluated) is a refusal fixture. 99be00926, bc0f6a0b3 and cce73f342 change digits only, which the station digit audit (admin-report-preview-live.logic.test.ts:230) holds.

## 2. The build
**A. rule-lists.mjs (new exports beside filesEntries :405)**
- `isLight(text)`: matches the line `/^Path:[ \t]*light[ \t]*$/m` inside the Description section only (between the DESCRIPTION BEGIN and END comment markers, one first-match reading as filesEntries gives the Files line). A card without the section is unmarked.
- `parseNameStatus(stdout)`: returns `[{status, path}]`.
- `filesChanges(entries, listed)`: `*` or `?` gives 'glob'; a trailing `/` or a listing other than exactly [entry] gives 'dir'; an empty listing gives 'A'; otherwise 'M'.
- `lightErrors({ changes, light, read })`:
  - No `light.allow` or `light.records` array: one fail-closed line.
  - A path on `records` is skipped.
  - 'glob' or 'dir' is refused.
  - A path off `allow` or on `not` is refused ("the card goes to the full path").
  - A status other than M is refused.
  - When any of the four report-words paths below, or any *.content.json, changes and `read` is supplied, it adds `wordsOnly(read)`. The launch call passes no `read`; the words guard runs at commit and at close.
- `wordsOnly(read)`, with `read.before(p)` and `read.after(p)` returning text or null. The paths are page-text.json (`T`), report-presentation.json (`P`), report-v2.decl.json (`D`) and the landing sample (`S`). Unparseable JSON is refused.
  - `T`: only `texts` is compared; `$comment` is ignored and no other top-level member may change (the file holds $comment and texts). The key set of `texts` must be equal before and after.
  - Each changed value must be a string with a non-space character.
  - A changed key matching `/legal|sponsored|not_evaluated|pending/` is refused.
  - For each changed value, the sorted `{token}`s (`/\{[^}]+\}/g`) must be equal before and after. Digits are not compared: the station digit audit (admin-report-preview-live.logic.test.ts:230) already refuses an added digit and a changed count.
  - `C`, each changed `*.content.json` (flat key to string files; keys starting with $ ignored): a key whose name matches /legal|sponsored|not_evaluated|pending/ that is added, removed or changed is refused.
  - `P`, if it or `T` changed: it must equal before with `page` removed, and `page` must equal `T`-after `texts`. A presentation change without page-text.json is refused this way.
  - `D`: it must equal before once `provenance.inputs_sha256_16` is removed, and that hash may move only when `T` changed.
  - `S`: admitted only when `T` changed. Its content, the decl hash and the goldens are held by the station suite (src/tests/report-schema.logic.test.ts:270 runs seed-report-v2.mjs --check), not by a commit hook.
- validateTable (:354): one line, for the light key only and skipped when the table has none (the fixture tables carry none), refusing an allow, not or records glob that matches no tracked path.

**B. rule-lists.json key `light`**
- allow: mobile/app/(app)/parcel-tool/**, mobile/src/components/surfaces/**, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/*.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, src/components/report/*.tsx, src/components/surfaces/web/**, src/app/(maxbld)/parcel-tool/page.tsx, src/app/(maxbld)/parcel-tool/SearchPageClient.tsx, src/app/(maxbld)/parcel-tool/[parcelId]/**, scripts/surfaces/**/*.content.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/_schema/mobile-theme.json, scripts/surfaces/_schema/web-theme.json, mobile/src/generated/surfaces/*.json, mobile/global.css, mobile/theme.rnr.generated.js, src/lib/surfaces/web/theme.generated.json, src/tests/fixtures/surfaces/**, src/tests/fixtures/report-page/**, mobile/__tests__/**, src/tests/surfaces/**.
- not: mobile/src/constants/contracts.ts, mobile/src/constants/authPage.ts, mobile/app/(app)/parcel-tool/delete-account.tsx, scripts/surfaces/**/web_login.content.json, scripts/surfaces/**/web_p*.content.json, scripts/surfaces/**/web_t*.content.json, scripts/surfaces/**/web_checkout_*.content.json, scripts/surfaces/**/web_account_delete.content.json, src/tests/surfaces/*.infra.test.ts, mobile/__tests__/*.lint.test.ts, mobile/__tests__/*.coverage.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/*-fixture.ts, src/tests/fixtures/surfaces/web_p*/**, src/tests/fixtures/surfaces/web_t*/**.
- records: docs/reports/lanes/**, docs/reports/reviews/**, docs/reports/panels/MF-*.json, docs/reports/red-evidence/**, backlog/**, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-*-*.json.
- The allow trees are narrowed where that removes entries, so light.not holds only what a kept glob cannot avoid. records stays, because lane records sit on no allow glob.
- `$comment`, one sentence: "A words-only edit of an existing report text in page-text.json, regenerated by seed-report-v2.mjs --write and the page capture, is light when wordsOnly passes (RR-1130); row-labels.json and report-presentation.json outside `page` stay off (RR-1129, RR-1115)."

**C. check-task-files.mjs (commit)**
- Placement: right after the card body is read (:60-64, the staged copy, else the HEAD copy), before the entries and the Files check. The returns at :45-57 stay byte for byte.
- A commit with a Task trailer must stage its card (check-backlog-task.mjs:41), so there is no index-only branch.
- A commit staging no path under src, scripts, mobile or migrations returns at :49 before the light check; the close catches the rest.
- If the body `isLight`, run `lightErrors` on the staged name-status, with `read` = `HEAD:` before and `:` after, against `readTable()`. The Files check runs unchanged after it.
- The trailer regex (:51) and the isTask text (:55) stay byte for byte (mcbylaws-loop-prereg.logic.test.ts:300-304).

**D. check-lane-close.mjs**
- planGateInner, after :1012: if `isLight(i.taskText)`, return `{ errors: lightErrors({ changes: filesChanges(entriesOf(i.taskText), i.listed), light: i.table.light }), lists: 0, findings: 0, line: `Plan: ${id} light path, no plan stage`, light: true }` (no read).
- planGateAt :1160: add `listed: (e) => g('--literal-pathspecs','ls-files','--',e)` lines.
- check(): `lightAtL = isLight(baseTask ?? '')`, the card at L.
- :1361: pass `light: lightAtL` into closeErrors beside planOnBoard. :907 reads `!i.planOnBoard && !i.light`. :912 stays as it is, so a stray plan-*.txt in a light lane is still read as a lens output.
- :1409: the pin gains `light: boardTable.light`. It is not added to :1310 (an equality check that would refuse every running lane; backlog-fold.mjs:420 mirrors it).
- After :1418, the exported pure function `lightCloseErrors`:
  - runs `lightErrors` on the range plus staged name-status, with `judge.light` and `read` = readBase and readRepo;
  - then `stationProblem(station, L, (_, x) => gitFacts(L).inRange(x), rounds.between)` (:657); not `rounds.inRange` (:1398), which caches its first R;
  - a missing base, L or rounds refuses (fail closed).

**E. backlog-brief.mjs**
- Reviewer (:236-280), for a marked card: print the Files line and one paragraph:
  "Light path (Path: light; RR-1126, RR-1127): no plan was reviewed. Judge the change against the card's one-line intent (its title), its Files line and each ruling the card quotes in its Description, and say where it does not match. Look for: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent; a new animation, as against a scene, zoom or rotation added to an existing one (RR-1118)."
  The risk words are AC5's (trap 13). No animation-diff check is added (RR-1121).
- Lane brief, for a marked card: take-order step 2 and the line after it (:219-220) are replaced by one line:
  '  2. This card is marked Path: light (Spec 137 7.1): it has no plan stage and no plan review, whatever a standing rule says. Build from the Description and its Files line, run no --plan, go to red tests, then the single output review. After a report words edit regenerate in the order Spec 137 7.1 gives.'
  An unmarked card keeps both lines byte for byte.

**F. backlog-lane.mjs.** No change expected. backlog-lane.mjs is not edited; the lane brief line is in backlog-brief.mjs (:219-220).

**G. Spec 137 §7.1.**
- One new paragraph line after :209. No line above :98 moves, and §7.6 and its hash do not change.
- The lane writes the date at commit 5. The planner trims words but keeps every named item.
- Text: "Dated note <date of commit 5, YYYY-MM-DD> (M-246, prior text kept; task-547, lane mctools547; RR-1115, RR-1120, RR-1121, RR-1126, RR-1128, RR-1130): Light path. A build card whose Description holds the line Path: light has no plan stage: its launch needs no plan evidence (no GROUNDER-PLAN.md, seat reports or FOLD-CHECK.md; the seat rule of the Spec 08 note of 2026-11-21 does not apply to it) when every Files entry is an exact, tracked file on light.allow of scripts/analysis/rule-lists.json and off light.not, the lane records (light.records) excepted. The same function (rule-lists.mjs lightErrors) refuses a changed path off the list or not a modification at each commit that stages a path under src, scripts, mobile or migrations (check-task-files.mjs; a lane's own edit of the marker or the table is judged again at close) and at close (check-lane-close.mjs: the marker of the launch commit, the board light key). A words-only edit of an existing report text, in page-text.json or a content.json, is light when wordsOnly passes (same keys, non-empty strings, same {tokens}, no legal, sponsored, not_evaluated or pending key changed, generated copies equal to their source). After such an edit regenerate in this order: seed-report-v2.mjs --write; report-capture.ts; report-page-capture.ts; the phone report golden test with REPORT_PROPS_WRITE=1 (the only writer of props); and, when a content.json changed, tracked-golden-capture.ts and emit-mobile-surfaces.mjs. No commit hook checks the generated copies; the station suite does. The close needs the single-form GROUNDER.md and a STATION.pass of the right form and place (a range commit, no covered path changed after it); the machine does not prove the suite ran. Every hook, the station suite and the McFrontend gate run as for any card. Change light.allow only when no light lane runs. backlog-next prints NO reviewed plan for a marked card: read it as light. The orchestrator records, from commit times, the elapsed time launch to fold and the output review time of the first three light cards beside the last ten page cards in ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt, one row per card id, after each of those folds, not at this card's close; a defect the operator reports on a light card pauses the path until he rules."
- After the commit, run `page --check`. If it moved, `page --write` and commit it with the change (trap 2).

## 3. Tests first
Each test file runs as the husky pre-commit line runs one (npx <runner> <file> --run, .husky/pre-commit-checks.sh:40). The red output is saved as red-n.out, and each commit goes through the real hooks.

**rule-lists.logic.test.ts, describe "task-547 light"**
- A1 (AC1, AC2): isLight is true on the marker line in the Description. It is false for task-547's own card, for an inline mention, and for a column-0 marker line in the Plan section or in the Notes.
- A2 (AC1): lightErrors refuses glob, dir, A, a path on `not` and a path off `allow`; it skips records; a missing `light` gives one fail-closed line; a marked card naming page-text.json passes launch.
- A3 (AC4): wordsOnly, with blobs read by `git show <sha>:<path>`.
  - Passes: 879ad714b^ to 879ad714b (its $comment edit is ignored); a $comment-only edit of page-text.json passes.
  - Refused, real commits: 96476e9fc (key `view.storeys` added); 8d48be5c0 (summary.not_evaluated). 99be00926, bc0f6a0b3 and cce73f342 are no fixtures (digits are the station audit).
  - Refused, each planted on the 879ad714b after-state: a `{n}` dropped from `gal.slide`; `side.walls` set to 1; side.walls set to an empty string; `legal.line` changed; a key removed; footer.legal changed in web_help.content.json; presentation `status_text` changed; presentation `page` edited with page-text unchanged; decl `version` changed; the decl hash moved with page-text unchanged; the landing sample changed without page-text; unparseable JSON.
- A4: parseNameStatus and filesChanges on fixed strings.

**rule-lists-table.logic.test.ts**
- T1 (AC1, AC4), the real table.
  - Not admitted: web_terms, web_privacy, surface-validate.mjs, contracts.ts, subscribe/actions.ts, src/lib/surfaces/report/core.ts, report-v2.rulings.json, row-labels.json, report-page.json, sign-in.tsx, PaywallScreen.tsx, MaxbldAppGate.tsx, login/page.tsx, subscribe/page.tsx, (static)/terms/page.tsx, MaxbldAuthClient.tsx, the onboarding terms.tsx, (app)/_layout.tsx, web_login.content.json, web_plans.content.json, surface-goldens.ts, auth-class-parity.infra.test.ts, the web_terms static.web.json golden.
  - Not a record: docs/reports/generated/127-surface-registry.md.
  - Admitted: mobile/global.css, buildFrame.ts, parcel-tool/page.tsx, BuildAnimation.tsx, reportPage.ts, parcelSearch.ts, trackedScreens.golden.test.ts, report-presentation.json, report-v2.decl.json, web_landing.sample.json.
  - validateTable gives [] and refuses a planted dead `not` glob.

**check-lane-close.logic.test.ts, describe "task-547 light"**
- L1 (AC1, AC3): planGateErrors, with `listed` from real git ls-files and the real table.
  - task-532's line verbatim is refused (props/ directory). With that entry replaced by props/ready.mobile.json it passes with an empty folder.
  - Each planted case is refused: web_terms; surface-validate.mjs; `mobile/__tests__/*.test.tsx`; an untracked NewPart.tsx.
  - task-499's line is refused (hooks, lotForm, src/tests/property).
  - The unmarked 532 line is refused for missing plan evidence, as today.
- L2 (AC3, AC2, AC7): scenario() with a `light` option and a board table whose light allows src/a.ts.
  - Closes with STATION.pass of the lane commit and no plan file.
  - Refused: no STATION.pass; a covered change after it; an added src/b.ts; the lane's own table widened (board pin).
  - A light lane with a plan-code-review.txt is read, not skipped.
  - The same lane unmarked is refused /no plan-stage lens output/, as today.

**check-task-files.logic.test.ts**
- C1 (AC2, AC4, AC6): temp repo, the real table, a marked card.
  - Passes: an M of reportPage.ts; a new prereg (a record); the three report files staged at 879ad714b over 879ad714b^.
  - Refused: web_terms; a new NewPart.tsx (A); report-presentation.json staged alone with a `page` edit; a presentation `status_text` edit; 96476e9fc's key addition.
  - An unmarked card passes as today.
  - An allowed path outside Files is still refused by the Files check.

**backlog-lane.logic.test.ts**
- D1 (AC1, AC3): a marked fixture card passes `--dry-run` with no plan evidence and prints 'plan gate ok: 0 lists, 0 findings, Plan light path, no plan stage'. With an off-list entry it exits 3 with "plan gate:".

**backlog-brief.logic.test.ts**
- B1 (AC5): `--reviewer` on a marked card prints the Files line and all ten risks; an unmarked card prints neither. The lane brief of a marked card holds the one Path: light line; an unmarked card keeps both lines byte for byte.
- S1 (AC8, AC9): the dated note appears once, inside `### 7.1 Launch and brief`. Its date matches 2026-12-dd. It holds LIGHT-TIMES.txt, launch to fold, output review time and last ten page cards.

AC8 has no other test (section 6). AC6 holds by construction (no .husky, mcbylaws gate or station file is on Files; C1's last case).

## 4. Commits
Each commit carries `Task: task-547`, names rules in words, carries no M-n, LC-n, R-XX, INV-n or BOOT-1 token, and goes through the real hooks.
0. B0, read-only: re-read every cite at the lane base; confirm each fixture path is tracked and each fixture sha resolves.
1. rule-lists.json `light` and rule-lists.mjs (A), with A1-A4 and T1.
2. check-task-files.mjs (C), with C1. The hook is live from the next commit, so its test is green first.
3. check-lane-close.mjs (D), with L1-L2.
4. backlog-brief.mjs (E), with B1 and D1.
5. Spec 137 §7.1 (G), with S1, and the page if it moved.

Then: the station suite on the last work commit (practice 4), in-out-single.txt, the reviewer, TRIAGE.md, and the records-only close. The closing commit stages none of rule-lists.json, rule-lists.mjs or check-lane-close.mjs (protected paths, :1303). tableLaunchErrors (:1219) passes, because the launch Files line names the table. task-547's own close reads `pin.light` from the board (absent); that is harmless, since this card is unmarked.

## 5. Size (GUESS)
About 100,000 characters of review diff (range 85,000 to 115,000): code about 42,000, tests about 53,000, spec about 5,500. This is under the two-part ceiling of Spec 137 §7.1. task-541's single-form diff was 116,949.

## 6. Timing (AC8), nothing built
At each of the first three light folds, the orchestrator writes one row per card, starting with the card id and the fold sha (a re-run replaces that row), into ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt, from commit times:
- launch = L (`git log wf2/board --first-parent --reverse -S@lane-<lane> -- <card>`);
- fold = the board's "Merge wf2/<lane> ... fold task-N" commit;
- output review = the commit adding in-out-single.txt to the commit adding GROUNDER.md;
- each time from `git log -1 --format=%cI`.

The ten latest folded page cards get the same three figures once, at the first light fold. A defect he reports pauses light launches until he rules, recorded as a dated note in the rulings log.

## 7. Not built (carried)
- The heavy drafts' items: AST check, SEC_WORDS on paths, mock sha, W1-W3, 12a-12g, the Elements block, caps, refusal patterns, the `expect(` count, the skip/only and pin-only-falls rules.
- task-548 (dropped into this card).
- Report kinds (d) to (h), which go to one full-path card, and an order-only guard.
- The picture tuner, Spec 08, tasks 540, 541 and 542.
- A backlog-next light label (cosmetic; the Spec paragraph tells the reader).
- Any change to backlog-fold.mjs or CLOSE_KEYS.
- An ordering rule between REPORT_PAGE_LAYOUT and loading cards.

## 8. Halt rules
Report and stop if: a fixture path or sha is missing at the lane base; a test outside sections 3 and 7 goes red; the page moves after any commit but 5; a cite has moved.

## Readers of the Files line (plan-readers.mjs --task task-547 at fb477afea)
.husky/pre-commit-checks.sh: not changed, it runs rule-lists.mjs page --check only and no wiring line changes on this card
scripts/analysis/backlog-fold.mjs: not changed, waitingCards skips a card with no GROUNDER-PLAN.md and CLOSE_KEYS keeps its four keys
scripts/analysis/backlog-next.mjs: not changed, it calls planGateAt whose result shape is kept; the light label is in the not-built list
scripts/analysis/plan-readers.mjs: not changed, it imports rule-lists.mjs exports that are kept unchanged by this card
scripts/deepseek-review.js: not changed, it imports rule-lists.mjs functions this card leaves byte for byte as they are
src/tests/backlog/backlog-fold.logic.test.ts: not changed, the fold and its pinned four keys behave exactly as before
src/tests/backlog/plan-readers.logic.test.ts: not changed, it names rule-lists.mjs and the page as fixture strings only
src/tests/backlog/backlog-gates-hardening.logic.test.ts: not changed, it runs backlog-brief.mjs on unmarked cards whose output is unchanged
src/tests/backlog/backlog-brief-context.logic.test.ts: not changed, it runs backlog-brief.mjs context output which this card does not touch
src/tests/backlog/check-backlog-task.logic.test.ts: not changed, it names Spec 137 lines above 7.1 that the new paragraph does not move
src/tests/hooks-composition.infra.test.ts: not changed, the pre-commit list and its nineteen generator arms keep their exact count
src/tests/mcbylaws-loop-prereg.logic.test.ts: not changed, the trailer regex and task-file test text of check-task-files.mjs are kept byte for byte
src/tests/fixtures/: not changed, the golden and fixture files are read by tests only and this card edits none of them
mobile/__tests__/fixtures/: not changed, the phone goldens are read by tests only and this card edits none of them

## Known traps
1: not applicable, no test count is moved by two commits and no count or exact-list pin is re-pinned on this card
2: applies, section 2 G and commit 5: rule-lists-by-kind.md with its writer rule-lists.mjs page --write, checked after each commit
3: applies, section 4: subjects and bodies name rules in words and carry no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, header and B0: every cite re-read at fb477afea and again at the lane base; task-541 is folded and no running lane changes these files (not verified, see below)
5: not applicable, this card adds or removes no page-table key; its guard refuses any key added or removed on a light card
6: not applicable, the card adds no file at all; every change is to an existing file outside the chk3 component globs
7: applies, sections 3 and Readers: the pinned check-task-files strings and the Spec 137 :84 and :98 pins are kept; existing scenario tests stay green because the new paths are keyed to the marker
8: applies, sections 2 C and D: the marker is read from the board head card at launch, the staged card (else the HEAD card) at commit and the launch-commit card at close; the list from the launch table, the worktree table and the board table respectively
9: not applicable, no capture runs on this card and no golden member is carried over or written by any writer
10: applies, header: the Files line stays written once in the Description and the plan refers to it without repeating it
11: not applicable, this card adds no tool-written record; GROUNDER.md and FIX-CHECK.md keep their existing save-report rules
12: not applicable, there is no UI change on this card; it changes hooks, the gate, a brief and one spec paragraph only
13: applies, section 2 E: the reviewer's risk words are AC5's text verbatim and the refusal lines name their source key
14: applies, section 7: the heavy drafts' items, task-548 and report kinds (d) to (h) are in the not-built list

## Failure paths
null: applies, section 2 A and D: a missing light key, a missing texts or page object, or no Files line is a refusal
link expired: not applicable, the light path reads no signed link or cached URL at any of the three call sites
request fails: not applicable, no network request is made; every read is a local git read, covered under read error
row absent: applies, section 2 D: a card absent at L, a missing STATION.pass or an unreadable lane dir refuses the close
user not entitled: not applicable, these are commit and close hooks with no user, entitlement or sign-in involved
Reduce Motion: applies, section 2 E: the reviewer paragraph names Reduce Motion and still-frame states as a risk to check
read error: applies, sections 2 A, C and D: a failed git read, unparseable report JSON or a missing base fails closed

Database: adds no table, the card changes hooks, a JSON key, a brief and one spec paragraph, with no migration

Plan review round 1: 49 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-547/GROUNDER-PLAN.md; triage docs/reports/reviews/task-547/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded one row per card id,
plan-compliance-agents-s5-1to3#2 HIGH folded the words guard runs
plan-compliance-agents-s5-1to3#4 MED folded a new animation, as
plan-compliance-agents-s7-s11#1 HIGH folded launch to fold and t
plan-compliance-agents-s7-s11#2 MED folded Pending the operator
plan-compliance-agents-s7-s11#3 MED folded as against a scene,
plan-compliance-inc-1#1 HIGH folded beside the last ten
plan-compliance-inc-1#2 HIGH folded lists: 0, findings:
plan-compliance-inc-1#3 MED folded zoom or rotation add
plan-compliance-ms-1#1 MED folded No animation-diff ch
plan-compliance-ms-1#2 MED folded starting with the ca
plan-compliance-plan-protocol#1 MED folded The risk words are A
plan-compliance-plan-protocol#3 MED folded The ten latest folde
plan-error-paths#1 MED folded is judged again at c
integration#1 HIGH folded mobile/src/component
integration#3 MED folded This card is marked
integration#7 MED folded The full regeneratio
reality-check#1 HIGH folded flat key to string f
reality-check#2 HIGH folded mobile/src/constants
reality-check#3 HIGH folded src/app/(maxbld)/par
reality-check#4 MED folded src/tests/surfaces/s
reality-check#5 MED folded Digits are not compa
reality-check#6 MED folded is ignored and no ot
regression#1 MED folded inside the Descripti
regression#2 MED folded Build from the Descr
regression#5 MED folded the machine does not
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12: rewritten as the one light path card under RR-1120, RR-1121, RR-1126, RR-1127 and RR-1128 (the earlier text was the heavy draft he rejected). task-548 is dropped into this card.

2026-12-12 taken on the board at lane launch (lane mctools547, worktree /Users/brettpreston_macmini/Buildo-wt-mctools547, branch wf2/mctools547), RR-0240

2026-12-12 lane mctools547: B0 done at the lane base 7acb88e33, every cite and fixture holds. Commit 1: the light key in scripts/analysis/rule-lists.json and isLight, parseNameStatus, filesChanges, lightErrors, wordsOnly and the validateTable line in rule-lists.mjs, with A1-A4 and T1. Deviation: the planted dropped-token case uses nbr.since (" since {date}"), because page-text.json at 879ad714b has no gal.slide text; wordsOnly takes the changed paths as a second argument (the content.json files it judges).

Commit 1 076749c7b (red-1.out: 5 failed, 169 passed; green: 514 + 13 passed, hook 3 min 1 s). Commit 2: check-task-files.mjs runs lightErrors on a marked card's staged name-status, with the words guard (HEAD before, the index after), before the Files check; test C1.

Commit 2 bea70e4cc (red-2.out: the C1 refusal case failed, 19 passed; green: 20 passed, hook 39 s). Commit 3: check-lane-close.mjs, the planGateInner early return for a marked card, listed in planGateAt, light read from the board pin, the no-plan-output waiver for a card marked at L, and lightCloseErrors (the light check on the range base against the index, STATION.pass by stationProblem); tests L1 and L2. The early return keeps the ids lines computed before it (none for a card without an Ids claimed line).

Commit 3 8fd95e966 (red-3.out: L1 and two L2 cases failed at assertions, 341 passed; green: 518 + 13 passed, hook 3 min 8 s). Commit 4: backlog-brief.mjs, the reviewer paragraph and Files line for a marked card, the one Path: light take-order line in the lane brief; tests B1 and D1 (D1 proves the launch dry run end to end on the gate of commit 3).

Commit 4 0ee72ed32 (red-4.out: the two B1 cases failed, 209 passed; green: 211 + 13 passed, hook 2 min 20 s). Commit 5: the Spec 137 7.1 dated note and S1.

Commit 5 97001972b (red-5.out: S1 failed, 33 passed; green: 34 + 13 passed, hook 43 s). rule-lists.mjs page --check current after every commit. The review context context-r2.md, written by the launch brief, is committed in a records commit before the station.

Station suite on 29c845929: STATION PASS (~/Buildo-scratch/push-station/pass/29c845929f95e8721c934b1b544022bf957e0ced.pass). Review inputs committed: in-out-single.txt (89,263 characters) and TASK; the lane stops for the separate reviewer.

Output review round 1: the reviewer's first file was refused by the save dry run on form (save-dry-1.out); the reviewer re-issued it (GROUNDER-from-reviewer-2.md), saved as GROUNDER.md unedited: review#1 MED, review#2 MED, review#3 LOW, review#4 LOW, 4 dropped.

GROUNDER.md committed 880875a83. Round 1 fix of review#1 and review#2 (the reviewer's default fold, as the orchestrator directed): light.not gains the two account content files, AccountBinding.tsx and the phone sign-in, sign-up, auth, paywall and account tests and goldens the reviewer names; test T1b (red first). review#3 piled; review#4 a test-only L2 case.

Fix commit a5fc04714 (red-6.out: T1b failed, 42 passed; green-6.out: 43 passed). The reviewer ruled review#1 and review#2 not fully closed; second fix by the orchestrator's list: the account, deletion and checkout golden folders, the account page and its generated copy, the subscription and terms tests, the web account and subscribe tests, the paywall pair with its generated copy and goldens, and web_landing.content.json (pending the operator) go on light.not; T1b extended (red first).

Second fix d04f6a362 (red-7.out: T1b failed, 42 passed; green-7.out: 43 passed); light.not at rule-lists.json:268. review#4: a test-only L2 case, the closing copy without the marker line is still judged as light (lightFinal in the scenario helper).

Second fix d04f6a362 (red-7.out: T1b failed, 42 passed; green-7.out: 43 passed); review#4 test 7dc23bca3 (green-8.out: 345 passed). FIX-CHECK.md signed by the reviewer (Fixed review#1 and review#2 at d04f6a362 scripts/analysis/rule-lists.json:268), saved unedited (dry run, then save, 321 bytes). The reviewer ruled no on the two leftover name-scan groups (the admin media delete files and the unauthorized-state goldens stay allowed: not sign-in, payments, legal text or account deletion, generated from allowed sources). web_landing.content.json is on light.not pending the operator: the orchestrator's interim call, not a ruling. Station on 7dc23bca3: run 1 STATION FAIL with every test passed and two test-runner worker RPC timeouts under a host load of about 15 (fail file 7dc23bca316f.fail); run 2 STATION PASS, copied as STATION.pass. --outcomes reads review#4's quote at HEAD (it moved one line in 7dc23bca3, the fixed commit); the close rereads a fixed id's quote at the Reviewed commit.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-547 (TOOLS.LIGHT), lane mctools547. Commit 1 076749c7b: the light key of rule-lists.json (allow, not, records) and isLight, parseNameStatus, filesChanges, lightErrors and wordsOnly in rule-lists.mjs, validateTable refusing a dead light glob; tests A1-A4, T1. Commit 2 bea70e4cc: check-task-files.mjs judges a marked card's staged paths and report words before the Files check; test C1. Commit 3 8fd95e966: the launch gate takes a marked build card with no plan evidence, the close reads the marker at the launch commit and light from the board, waives the plan-output line and asks the light check and a STATION.pass of the right form and place; tests L1, L2. Commit 4 0ee72ed32: the reviewer prompt and the lane brief of a marked card; tests B1, D1. Commit 5 97001972b: the Spec 137 7.1 dated note; test S1. Every commit red first, then green through the real hooks. Output review in the single form: inputs deaf39dd6 (89,263 characters); review#1 and review#2 (MEDIUM, account, sign-in, paywall and landing paths reachable) fixed in a5fc04714 and d04f6a362 (light.not, test T1b red first), FIX-CHECK.md signed by the reviewer; review#4 (LOW, a missing test) added in 7dc23bca3; review#3 (LOW) piled. STATION PASS on 7dc23bca3. web_landing.content.json is on light.not pending the operator.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-12/mctools547/GROUNDER.md; triage docs/reports/lanes/2026-12-12/mctools547/TRIAGE.md
review#1 MED fixed d04f6a3
review#2 MED fixed d04f6a3
<!-- SECTION:FINAL_SUMMARY:END -->
