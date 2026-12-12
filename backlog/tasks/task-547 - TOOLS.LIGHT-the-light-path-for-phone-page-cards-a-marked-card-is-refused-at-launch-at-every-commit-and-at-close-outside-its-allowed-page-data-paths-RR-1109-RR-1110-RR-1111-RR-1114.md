---
id: TASK-547
title: >-
  TOOLS.LIGHT - one light path for phone and web page fixes: no plan review, one
  final output check, refused off an allow list (RR-1109 to RR-1130)
status: LATER
assignee: []
created_date: '2026-12-11T20:00:00Z'
updated_date: '2026-12-12T15:30:00Z'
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
What it brings (stated plainly)
- A card marked "Path: light" skips the plan stage: no planner, no plan lens round, no seats, no plan grounder, no plan triage, no fold check, no plan refresh. It keeps one final grounder check on the output (the single review form task-540 built), the commit hooks, the station suite and his look on the phone.
- It is refused at launch, at every commit and at close unless every changed path is on one allow list. Anything off the list goes to the full path.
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
- RR-1128, operator: "1. y 2 y 3?  - are we talking about the lane here - what lane would this run?" Ruled yes: the first three light cards are timed and a defect he reports pauses the path; a station pass is required before a light card closes. Item 3 was answered by RR-1129 (not yet) and RR-1130 (report changes in a safe way): row-labels.json stays off; report-presentation.json is admitted only as the generated copy of page-text.json, behind the words guard.
- RR-1129, operator: "No yet. How does this impact our phone path fixes? Can they use the light path now?"
- RR-1130, operator: "report chnges need to be apart of the light path in a safe way" Ruled by the grounder (GROUNDER-RR1130-REPORT-WORDS-handback.txt): a words-only edit of an existing report text is light with one guard; structure, order, new or split texts, options, the carousel and ad spaces stay full path (RR-1115).
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it"

The design, as the grounder ruled it (Sonnet-Grounder, hand-backs GROUNDER-SHORT-ONE-CARD-handback.txt and GROUNDER-SHORT-POINT8-handback.txt in ~/Buildo-scratch/lanes-20261211/lightpath/; the planner re-reads every cite)
- One marker line on the card, "Path: light". One function in scripts/analysis/rule-lists.mjs, called at launch (dry run included), at every commit (scripts/hooks/check-task-files.mjs) and at close (scripts/hooks/check-lane-close.mjs), on the card's changed paths only. An unmarked card behaves as today.
- Every Files entry is an exact file (no directory, no glob). Every changed path is on the allow list and has status M, never A, except the records a lane writes.
- The allow list (key light.allow in scripts/analysis/rule-lists.json, checked against the tree): mobile/app/**, mobile/src/components/**, mobile/src/constants/*.ts except contracts.ts (the mirror of docs/specs/_contracts.json), mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts; src/components/report/*.tsx, src/components/surfaces/web/**, src/app/(maxbld)/parcel-tool/** except its server actions (**/actions.ts); scripts/surfaces/**/*.content.json except web_terms.content.json and web_privacy.content.json; scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/mobile-theme.json, scripts/surfaces/_schema/web-theme.json; the generated outputs their writers produce (mobile/src/generated/surfaces/*.json, mobile/global.css, mobile/theme.rnr.generated.js, src/lib/surfaces/web/theme.generated.json, src/tests/fixtures/surfaces/**, src/tests/fixtures/report-page/**, and, only through the words guard, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json); tests under mobile/__tests__/** and src/tests/surfaces/**; the lane's records, any status (light.records: docs/reports/lanes/**, docs/reports/reviews/**, docs/reports/panels/MF-*.json, docs/reports/red-evidence/**, backlog/**, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-*-*.json). Everything else is refused: descriptors, other schema files, src/lib/**, src/app/api/**, migrations/, supabase/, scripts/surfaces/*.mjs and *.ts (the checkers and generators), scripts/analysis/**, scripts/hooks/**, docs/specs/**, mcbylaws/**.
- Launch: a marked build card needs no plan evidence (one early return in the plan gate, keyed to the marker and the qualifier).
- Close: the single-form GROUNDER.md as today, and, new, a STATION.pass whose sha is in the lane range with no covered path changed after it (reuse stationProblem). Phone files get no typecheck or tests at commit, only in the station suite, so this makes RR-1119 true by machine. The close's no-plan-output line (check-lane-close.mjs:907) is waived for a card marked at its launch commit.
- One guard on report words (wordsOnly, scripts/analysis/rule-lists.mjs; at commit and at close): in page-text.json the key set is unchanged, each changed value is a string, no changed key matches legal, sponsored, not_evaluated or pending, and the digit runs and {token}s of each changed value are the same before and after; report-presentation.json is unchanged outside page and its page equals page-text.json texts; report-v2.decl.json is unchanged apart from provenance.inputs_sha256_16, which moves only with page-text.json; web_landing.sample.json changes only with page-text.json. Words commits touch scripts/surfaces/**, so the McFrontend prereg, queue row and panel record apply.
- The reviewer's prompt for a marked card (scripts/analysis/backlog-brief.mjs) tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and names this path's risks.
- Kept unchanged: every pre-commit check, chk3, the surface validator, the Files-line check, the station suite, the McFrontend gate (prereg, queue row, panel record). The pin in src/tests/surfaces/surface-conformance.logic.test.ts stays exact both ways.
- Not on this card: the picture tuner (a re-draw changes no repo file), Spec 08, tasks 540, 541 and 542.

Settled by the planner: the scheduled fold skips a card with no GROUNDER-PLAN.md (backlog-fold.mjs:809-821), so backlog-fold.mjs does not change; the McFrontend records stay as they are.

Text: orchestrator, from drafter Sonnet-Drafter (DRAFT-SHORT-ONE-CARD-handback.txt) as corrected by the grounder's ruling. Nothing here is an operator ruling except the quoted lines.

Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A card marked "Path: light" whose Files line holds a directory, a glob, a path off the allow list or a file with status A (records excepted) is refused at launch, the dry run included. A qualifying card passes. Fixtures are real past Files lines with one planted case each; web_terms.content.json and scripts/surfaces/surface-validate.mjs must be refused.
- [ ] #2 The same function refuses at every commit and at close, on the card's changed paths only. An unmarked card behaves as today.
- [ ] #3 A marked build card launches with no plan evidence. Its close needs the single-form GROUNDER.md as today and a STATION.pass whose sha is in the lane range with no covered path changed after it.
- [ ] #4 A light card's report words change that fails wordsOnly is refused at commit and at close: a key added or removed, a non-string value, a changed key matching legal, sponsored, not_evaluated or pending, a changed digit run or {token}, report-presentation.json changed outside page or not equal to page-text.json, a report-v2.decl.json change beyond provenance.inputs_sha256_16, or the decl hash or the landing sample moved without page-text.json. Real fixtures: 879ad714b passes; 96476e9fc (key added), 99be00926, bc0f6a0b3 and cce73f342 (digits) and 8d48be5c0 (not_evaluated) are refused; a planted case for each other refusal.
- [ ] #5 The reviewer's prompt for a marked card tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and to say where it does not match. It names the path's risks: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent.
- [ ] #6 Every pre-commit check, the station suite and the McFrontend gate still run on a light card; a light commit without their records is refused as today.
- [ ] #7 The key light is read from the board's table at close (the pin object, check-lane-close.mjs:1409), so a lane cannot widen its own list; it is not added to the equality list at :1310.
- [ ] #8 Spec 137 7.1 names where the orchestrator records, from commit times, the elapsed time launch to fold and the output review time of the first three light cards beside the last ten page cards (~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt), and that a defect the operator reports on a light card pauses the path until he rules. The figures are written after each of those folds, not at this card's close.
- [ ] #9 One short paragraph in Spec 137 section 7.1 states the rule. Nothing else is added to the specs.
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
# PLAN-547-v2: TOOLS.LIGHT. One light path for phone and web page fixes: a card marked "Path: light" has no plan stage, keeps the single-form output review, is refused at launch, at every commit and at close unless every changed path is on one allow list, and may change the words of an existing report text behind one words guard (RR-1109 to RR-1130).

**Board HEAD:** fb477afeaa7c7730a2239d590d64468c7a5ad71e. I re-read every cite below at this head. task-541 is folded (4f172ad9d).

**v2 adds one thing to v1.** It folds RR-1130 as the grounder ruled it (GROUNDER-RR1130-REPORT-WORDS-handback.txt, kind (a), "light with one guard"), corrected against the tree in section 1 point 6. Nothing else of v1 is re-opened.

**Card:** type build. Lane mctools547, label LANE-RECORDS, milestone m-3. This card runs on the full path and is not marked: its own text holds "Path: light" only inside quotes.

**Review form:** REVIEW_FORM is 'single' (scripts/hooks/check-lane-close.mjs:583). The lane uses in-out-single.txt, one reviewer through `backlog-brief.mjs --reviewer`, and FIX-CHECK.md for a fix made after Reviewed.

**Files line:** the card's line, unchanged (trap 10). backlog-fold.mjs does not join it. scripts/analysis/backlog-lane.mjs is expected to stay unchanged; it stays listed, and a listed path that is not staged is allowed.

Ids claimed: none

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

## 0. Rulings (copied with rule-lists.mjs quote)
Ruling: RR-1115 "schema needs to full path"
Ruling: RR-1118 "adding a new animation would be the full path"
Ruling: RR-1119 "we run it right away"
Ruling: RR-1120 "has to be simple but effective"
Ruling: RR-1121 "The key principles must be maintained"
Ruling: RR-1126 "One path with a final grounder"
Ruling: RR-1128 "1. y 2 y 3?"

RR-1129 ("No yet...") keeps the two label files off the list. RR-1130 ("report chnges need to be apart of the light path in a safe way") is later and governs where the two differ. RR-1115 stands: report structure, order, new or split texts, options, the carousel and ad spaces stay on the full path (grounder kinds (d) to (h)). row-labels.json stays off the list. report-presentation.json is admitted only as the generated copy of page-text.json, behind the guard.

## 1. What the code does today (settled by reading)
1. **Launch.** backlog-lane.mjs:95-100 runs planGateAt (check-lane-close.mjs:1144), then planGateErrors (:992), then planGateInner (:996), for every build or fix card, the dry run included.
   - A build card with no evidence is refused at :1016, :1052, :1086 and :1040-1043, so the light path needs one early return there.
   - backlog-next.mjs --lanes calls the same gate (:76, :87-90).
   - The fold's waitingCards (backlog-fold.mjs:809-821) skips a card with no GROUNDER-PLAN.md (:814). So plan-prep refresh never runs for a light card, and backlog-fold.mjs does not change.
   - planBoundAt (:1640) returns bound false without a GROUNDER-PLAN file (:1656), so the lane guard's N1 rule does not apply.
2. **Close.** The single form goes through singleClose (:920). Line :907, which sits outside the lens loop, refuses "no plan-stage lens output" when planOnBoard (:1361) is false and there is no plan-*.txt. scenario() hides this, because it always writes plan-code-review.txt (test :195, refusal at :270). The light path waives that line at :1361.
3. **Allow list.** I checked each entry with git ls-files at this head.
   - (maxbld) holds only admin/ and parcel-tool/.
   - Two server actions ('use server', Stripe) and mobile/src/constants/contracts.ts (the mirror of docs/specs/_contracts.json) are excluded.
   - mobile/global.css and mobile/theme.rnr.generated.js are the outputs of mobile-theme.json (emit-mobile-theme.mjs:27-28).
   - Glob form is the one the table's `exempt` key already uses: matchesAny in mcbylaws/paths.mjs:77-107.
   - Status A is detected at launch by git ls-files at the board head, at commit by `git diff --cached --name-status --no-renames`, and at close by `git diff --name-status --no-renames <merge-base> HEAD` plus the staged statuses.
4. **One code path.** The three callers each build `[{status, path}]` and call `lightErrors` in rule-lists.mjs.
5. **McFrontend cost.** It applies only when a commit touches the `frontend` list (mcbylaws/protected-paths.json:20-31). A report words change always does, because it is under scripts/surfaces/**.
   - The cost: the queue row on the board at launch and BUILT after the fold (c40a5dbca, dd972f977); prereg-MF-n-1.json and docs/reports/panels/MF-n.json (recordOk, panel.mjs:30-35) in one records commit (734141ffc); all three on the Files line.
   - The panel record's plan field reads "Path: light, no plan review (Spec 137 7.1)".
   - Nothing on this card makes this cheaper without turning the gate off, so it is left as is.
6. **Report words (RR-1130), checked at the head. The grounder's corrections are marked.**
   - page-text.json `texts` holds 253 keys, all strings. report-presentation.json `page` holds the same 253 keys in the same order with equal values: `page` is read from page-text.json at seed-report-v2.mjs:597.
   - `seed-report-v2.mjs --write` writes four files (:615-617, :742): report-v2.decl.json, report-v2.rulings.json, report-v2-seed/catalogue-fields.json and report-presentation.json.
   - A words change moves only presentation `page` and decl `provenance.inputs_sha256_16` (:592). The rulings and catalogue-fields files are rewritten byte for byte, so git shows no change.
   - Correction: report-v2.rulings.json does not need to be on the list. A no-op write is not a change, and as an off-list path any real change to it is refused.
   - `seed-report-v2.mjs --check` and `report-schema.mjs --check` both pass at this head (run, writing nothing).
   - Five past words commits show what a words change rewrites: 879ad714b, cce73f342, bc0f6a0b3, 99be00926, 8d48be5c0. Each changed page-text.json, report-presentation.json, report-v2.decl.json (hash only), scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, and fixtures under src/tests/fixtures/report-page/** and src/tests/fixtures/surfaces/report/**. Some also changed a content.json, its generated slice and the phone goldens, which are already allowed.
   - Correction: the landing sample (written by report-page-capture.ts:56, :250, and checked by its --check at :238-244) is a generated output the grounder missed.
   - Correction: none of the five commits touched docs/reference/maxbld-report-v2-*. Those are the report-schema --write outputs, and they stay off the list.
   - Correction: docs/reports/generated/127-surface-registry.md is generated only from surface-census.json and the database schema (generate-surface-registry.mjs:17-25). A light card cannot change either of those, so that file never needs admitting. v1's record glob docs/reports/** is too wide: it would admit a hand edit of any generated report page. v2 narrows the records glob.
   - 96476e9fc, the coordinator's suggested passing fixture, is not words-only. It adds the key `view.storeys` and also changes descriptors, report-page.json and src/lib. It becomes the real "key added" refusal case.
   - 879ad714b is the passing fixture. In its three report files only side.walls, option.o5.title and option.o6.title change their words, and decl changes only its hash. Its other files (Spec 126, content and goldens) are not used.
   - The other four commits are each refused by one guard rule, so they become real refusal fixtures:
     - 99be00926: the digit run 10 is removed.
     - bc0f6a0b3: the digit 6 is added.
     - cce73f342: the digit 2 is added.
     - 8d48be5c0: summary.not_evaluated changes.
     The fe.05 audit (admin-report-preview-live.logic.test.ts:229-231) pins digits for the same reason.

## 2. The build
**A. rule-lists.mjs (new exports beside filesEntries :405)**
- `isLight(text)`: matches the line `/^Path:[ \t]*light[ \t]*$/m`.
- `parseNameStatus(stdout)`: returns `[{status, path}]`.
- `filesChanges(entries, listed)`: for each Files entry, `*` or `?` is 'glob'; a trailing `/` or a listing other than exactly [entry] is 'dir'; an empty listing is 'A'; otherwise 'M'.
- `lightErrors({ changes, light, read })`:
  - No `light.allow` or `light.records` array: one line, fail closed.
  - A path on `records` is skipped.
  - 'glob' or 'dir' is refused: a light card names exact files.
  - A path off `allow`, or on `not`, is refused: "the card goes to the full path".
  - A status other than M is refused.
  - When any of the four report-words paths below changes, it adds `wordsOnly(read)`.
- `wordsOnly(read)` (this replaces v1's pageTextErrors). `read.before(p)` and `read.after(p)` return text or null. The four paths are page-text.json (`T`), report-presentation.json (`P`), report-v2.decl.json (`D`) and the landing sample (`S`).
  - Any JSON that will not parse is refused (fail closed).
  - `T`: the key set of `texts` must be equal before and after. Any key added or removed is refused; v1 refused only keys matching the regex.
  - Each changed value must be a string.
  - A changed key matching `/legal|sponsored|not_evaluated|pending/` is refused.
  - For each changed value, the sorted digit runs (`/\d+/g`) and the sorted `{token}`s (`/\{[^}]+\}/g`) must be equal before and after.
  - `P`, if it changed or `T` changed: equal to before with `page` removed, and `page` equal to `T`-after `texts`. This refuses a presentation change made without page-text.json: either its `page` no longer equals `texts`, or something outside `page` moved.
  - `D`: equal to before once `provenance.inputs_sha256_16` is removed, and that hash may move only when `T` changed.
  - `S`: admitted only when `T` changed. Its content is held by its writer's --check (report-page-capture.ts:238-244) and the fold's generated set.
- validateTable (:354): one line refusing an allow, not or records glob that matches no tracked path.

**B. rule-lists.json key `light`**
- allow: mobile/app/**, mobile/src/components/**, mobile/src/constants/*.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, src/components/report/*.tsx, src/components/surfaces/web/**, src/app/(maxbld)/parcel-tool/**, scripts/surfaces/**/*.content.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/_schema/mobile-theme.json, scripts/surfaces/_schema/web-theme.json, mobile/src/generated/surfaces/*.json, mobile/global.css, mobile/theme.rnr.generated.js, src/lib/surfaces/web/theme.generated.json, src/tests/fixtures/surfaces/**, src/tests/fixtures/report-page/**, mobile/__tests__/**, src/tests/surfaces/**.
- not: scripts/surfaces/parcel_product/F06/surfaces/web_terms.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_privacy.content.json, mobile/src/constants/contracts.ts, src/app/(maxbld)/parcel-tool/**/actions.ts.
- records: docs/reports/lanes/**, docs/reports/reviews/**, docs/reports/panels/MF-*.json, docs/reports/red-evidence/**, backlog/**, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-*-*.json.
- `$comment`, one sentence: "A words-only edit of an existing report text in page-text.json, regenerated by seed-report-v2.mjs --write and the page capture, is light when wordsOnly passes (RR-1130); row-labels.json and report-presentation.json outside `page` stay off (RR-1129, RR-1115)."

**C. check-task-files.mjs (commit)**
- Placement: after the code-staged return (:49) and the trailer read (:51-55), and before the `taskFiles.length === 0` return (:57).
- It reads the card: the staged copy, else the index copy, found with the existing isTask test.
- If the card `isLight`, it runs `lightErrors` on the staged name-status, with `read` = `HEAD:` before and `:` after, against `readTable()`.
- The Files check runs unchanged after it.
- The trailer regex (:51) and the isTask text (:55) stay byte for byte, because mcbylaws-loop-prereg.logic.test.ts:300-304 pins them.

**D. check-lane-close.mjs**
- planGateInner, after :1012: if `isLight(i.taskText)`, return `{ errors: lightErrors({ changes: filesChanges(entriesOf(i.taskText), i.listed), light: i.table.light }), lists: r.lists.length, findings: 0, line, light: true }`.
- planGateAt :1160: add `listed: (e) => g('--literal-pathspecs','ls-files','--',e)` lines.
- check():
  - `lightAtL = isLight(baseTask ?? '')`, the card at L.
  - :1361: planBoard is true when lightAtL. This waives :907.
  - :1409: the pin gains `light: boardTable.light`. It is not added to :1310: that list is an equality check that would refuse every running lane whose table lacks the key, and backlog-fold.mjs:420 mirrors it.
- After :1418, the exported pure `lightCloseErrors` runs:
  - `lightErrors` on the range plus staged name-status, with `judge.light`, `read` = readBase and readRepo.
  - Then `stationProblem(station, L, (_, x) => gitFacts(L).inRange(x), rounds.between)` (:657). It does not use `rounds.inRange` (:1398), which caches its first R only.
  - A missing base, L or rounds is refused (fail closed).

**E. backlog-brief.mjs (reviewer, :236-280)**
- For a marked card it prints the Files line and one paragraph:
- "Light path (Path: light; RR-1126, RR-1127): no plan was reviewed. Judge the change against the card's one-line intent (its title), its Files line and each ruling the card quotes in its Description, and say where it does not match. Look for: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent."
- The risk words are AC5's (trap 13).

**F. backlog-lane.mjs.** No change expected (see v1). Line :166 is about 2,000 characters long, so editing it would cost about 9,000 characters of diff.

**G. Spec 137 §7.1.** One new paragraph line after :209. No line above :98 moves (the brief tests pin :84 and :98), and §7.6 and its hash are untouched.
- Text: "Dated note 2026-12-1N (M-246, prior text kept; task-547, lane mctools547; RR-1115, RR-1120, RR-1121, RR-1126, RR-1128, RR-1130): Light path. A build card whose Description holds the line `Path: light` has no plan stage. The launch gate needs no plan evidence when every Files entry is an exact, already tracked file on `light.allow` of scripts/analysis/rule-lists.json, the lane's records (`light.records`) excepted. The same function (rule-lists.mjs lightErrors) refuses, at every commit (check-task-files.mjs) and at close (check-lane-close.mjs, the board's `light` key), a changed path off the list or not a modification. A words-only edit of an existing report text in page-text.json, regenerated, is light when `wordsOnly` passes (same keys, same digits and {tokens}, no legal, sponsored, not_evaluated or pending key, generated copies equal to their source). The close needs the single-form GROUNDER.md and a STATION.pass of a range commit with no covered path changed after it. Every hook, the station suite and the McFrontend gate run as for any card. The orchestrator records the first three light cards' elapsed times in ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt. A defect the operator reports on a light card pauses the path until he rules."
- After the commit, run `page --check`. If it moved, run `page --write` and commit the page with the change (trap 2).

## 3. Tests first (each red, with output saved as red-n.out, then green)
**rule-lists.logic.test.ts, describe "task-547 light":**
- A1 (AC1, AC2): isLight on the marker line; false for task-547's own card and for an inline mention.
- A2 (AC1): lightErrors refuses glob, dir, A, a path on `not` and a path off `allow`; skips records; one fail-closed line when `light` is missing.
- A3 (AC4): wordsOnly, reading blobs with `git show <sha>:<path>`.
  - Passes: 879ad714b^ to 879ad714b.
  - Refused, real commits: 96476e9fc (key `view.storeys` added); 99be00926 (digit removed); bc0f6a0b3 and cce73f342 (digit added); 8d48be5c0 (summary.not_evaluated).
  - Refused, each planted on the 879ad714b after-state: a `{n}` dropped from `gal.slide`; `side.walls` set to 1 (not a string); `legal.line` changed; a key removed; presentation `status_text` changed; presentation `page` edited with page-text unchanged; decl `version` changed; the decl hash moved with page-text unchanged; the landing sample changed without page-text; unparseable JSON.
- A4: parseNameStatus and filesChanges on fixed strings.

**rule-lists-table.logic.test.ts:**
- T1 (AC1, AC4), the real table.
  - Not admitted: web_terms, web_privacy, surface-validate.mjs, contracts.ts, subscribe/actions.ts, src/lib/surfaces/report/core.ts, report-v2.rulings.json, report-v2-seed/row-labels.json, report-page.json.
  - Not a record: docs/reports/generated/127-surface-registry.md.
  - Admitted: mobile/global.css, buildFrame.ts, parcel-tool/page.tsx, report-presentation.json, report-v2.decl.json, web_landing.sample.json.
  - validateTable gives [], and refuses a planted dead `not` glob.

**check-lane-close.logic.test.ts, describe "task-547 light":**
- L1 (AC1, AC3): planGateErrors with `listed` from real git ls-files and the real table.
  - task-532's line verbatim is refused (props/ directory). With that entry replaced by props/ready.mobile.json it passes, with an empty folder.
  - Each of these, added to the passing line, is refused: web_terms; surface-validate.mjs; `mobile/__tests__/*.test.tsx`; an untracked NewPart.tsx.
  - task-499's line is refused (hooks, lotForm, src/tests/property).
  - The unmarked 532 line is refused for missing plan evidence, as today.
- L2 (AC3, AC2, AC7): scenario() with a `light` option and a board table whose light allows src/a.ts.
  - Closes with STATION.pass of the lane commit and no plan file.
  - Refused: no STATION.pass; a covered change after it; an added src/b.ts; the lane's own table widened (board pin).
  - The same lane unmarked is refused /no plan-stage lens output/, as today.

**check-task-files.logic.test.ts:**
- C1 (AC2, AC4, AC6): temp repo, the real table, a marked card.
  - Passes: an M of reportPage.ts; a new prereg (a record); the three report files staged at 879ad714b with 879ad714b^ as base.
  - Refused: web_terms; a new NewPart.tsx (A); report-presentation.json staged alone with a `page` edit; a presentation `status_text` edit; 96476e9fc's key addition.
  - A card marked in the index but not staged is still checked.
  - An unmarked card passes as today.
  - An allowed path outside Files is still refused by the Files check.

**backlog-lane.logic.test.ts:**
- D1 (AC1, AC3): a marked fixture card passes `--dry-run` with no plan evidence; with an off-list entry it exits 3 "plan gate:".

**backlog-brief.logic.test.ts:**
- B1 (AC5): `--reviewer` on a marked card prints the Files line and all nine risks; an unmarked card prints neither.
- S1 (AC9): the dated note appears once, inside `### 7.1 Launch and brief`.

AC8 has no test (section 6). AC6 holds by construction: no .husky, mcbylaws gate or station file is on Files, and C1's last case shows the existing check still runs.

## 4. Commits (each with `Task: task-547`; rules named in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token; through the real hooks)
0. B0, read-only: re-read every cite at the lane base; confirm each fixture path is tracked and each fixture sha resolves.
1. rule-lists.json `light`, rule-lists.mjs (A), with A1-A4 and T1.
2. check-task-files.mjs (C), with C1. The hook is live at the next commit, so its test is green first.
3. check-lane-close.mjs (D), with L1-L2.
4. backlog-brief.mjs (E), with B1 and D1.
5. Spec 137 §7.1 (G), with S1, and the page if it moved.

Then: the station on the last work commit (practice 4), in-out-single.txt, the reviewer, TRIAGE.md, and the records-only close.
- The closing commit may not stage rule-lists.json, rule-lists.mjs or check-lane-close.mjs (protected paths, :1303).
- tableLaunchErrors (:1219) passes, because the launch Files line names the table.
- task-547's own close reads `pin.light` from the board, where it is absent. That is harmless: this card is unmarked.

## 5. Size (GUESS)
About 100,000 characters of review diff, in a range of 85,000 to 115,000.
- Code: about 41,000 (check-lane-close about 16,000; wordsOnly about 5,000).
- Tests: about 54,000.
- Spec: about 5,000.

This is under the two-part ceiling of Spec 137 §7.1 (about 80,000 per part, two parts at most). For comparison, task-541's single-form diff was 116,949.

## 6. Timing (AC8), nothing built
At each of the first three light folds the orchestrator writes one row per card into ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt, from commit times:
- launch = L (`git log wf2/board --first-parent --reverse -S@lane-<lane> -- <card>`);
- fold = the board's "Merge wf2/<lane> ... fold task-N" commit;
- output review = the commit adding in-out-single.txt to the commit adding GROUNDER.md;
- each read with `git log -1 --format=%cI`.

The ten latest folded page cards get the same three figures once, at the first light fold. A defect he reports pauses light launches until he rules, recorded as a dated note in the rulings log.

## 7. Not built (carried)
- The heavy drafts' items: the AST position check, SEC_WORDS on paths, the mock sha check, word rules W1-W3, animation checks 12a-12g, the Elements block, line caps, refusal patterns, the `expect(` count, the skip and only rules, the pin-only-falls rule.
- task-548, dropped into this card.
- Report kinds (d) to (h), which go to one full-path card; an order-only guard (ruled against by the grounder, RR-1121).
- The picture tuner, Spec 08, and tasks 540, 541 and 542.
- A backlog-next light label (cosmetic: its --lanes line, :76-79, says "NO reviewed plan" for a light card).
- Any change to backlog-fold.mjs or CLOSE_KEYS.
- An ordering rule between REPORT_PAGE_LAYOUT and loading cards (an orchestrator rule, not a check on this card).

## 8. Halt rules
Report and stop if:
- a fixture path or sha is missing at the lane base;
- a test outside sections 3 and 7 goes red;
- the page moves after any commit other than 5;
- a cite has moved.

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
8: applies, sections 2 C and D: the marker is read from the board head card at launch, the index card at commit and the launch-commit card at close; the list from the launch table, the worktree table and the board table respectively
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12: rewritten as the one light path card under RR-1120, RR-1121, RR-1126, RR-1127 and RR-1128 (the earlier text was the heavy draft he rejected). task-548 is dropped into this card.
<!-- SECTION:NOTES:END -->
