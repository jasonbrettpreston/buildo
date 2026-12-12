# Review context for task-547 (no plan id) written 2026-12-12 by backlog-brief.mjs (round 2)

## Task
task-547 TOOLS.LIGHT - one light path for phone and web page fixes: no plan review, one final output check, refused off an allow list (RR-1109 to RR-1130)
status: RUNNING · milestone: m-3 · assignee: @lane-mctools547 · labels: LANE-RECORDS

## Description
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

## Acceptance criteria
- #1 A card marked "Path: light" whose Files line holds a directory, a glob, a path off the allow list or a file with status A (records excepted) is refused at launch, the dry run included. A qualifying card passes. Fixtures are real past Files lines with one planted case each; web_terms.content.json and scripts/surfaces/surface-validate.mjs must be refused.
- #2 The same function refuses at each commit that stages a path under src, scripts, mobile or migrations, and at close, on the card's changed paths only (a lane's own edit of the marker or the table is judged again at close against the launch commit and the board). An unmarked card behaves as today.
- #3 A marked build card launches with no plan evidence. Its close needs the single-form GROUNDER.md as today and a STATION.pass whose sha is in the lane range with no covered path changed after it.
- #4 A light card's report words change that fails wordsOnly is refused at commit and at close: a key added or removed, a value that is not a non-empty string, a changed key matching legal, sponsored, not_evaluated or pending (in page-text.json and in any changed content.json), a changed {token}, report-presentation.json changed outside page or not equal to page-text.json, a report-v2.decl.json change beyond provenance.inputs_sha256_16, or the decl hash or the landing sample moved without page-text.json. Real fixtures: 879ad714b passes (its $comment edit is ignored); 96476e9fc (key added) and 8d48be5c0 (not_evaluated) are refused; a planted case for each other refusal. A changed digit is not refused here; the station digit audit (admin-report-preview-live.logic.test.ts, DIGIT_TEXTS) holds it.
- #5 The reviewer's prompt for a marked card tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and to say where it does not match. It names the path's risks: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent; a new animation, as against a scene, zoom or rotation added to an existing one (RR-1118).
- #6 Every pre-commit check, the station suite and the McFrontend gate still run on a light card; a light commit without their records is refused as today.
- #7 The key light is read from the board's table at close (the pin object, check-lane-close.mjs:1409), so a lane cannot widen its own list; it is not added to the equality list at :1310.
- #8 Spec 137 7.1 names where the orchestrator records, from commit times, the elapsed time launch to fold and the output review time of the first three light cards beside the last ten page cards (~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt), and that a defect the operator reports on a light card pauses the path until he rules. The figures are written after each of those folds, not at this card's close.
- #9 One short paragraph in Spec 137 section 7.1 states the rule. Nothing else is added to the specs.

## Implementation Plan
#### PLAN-547-v3: TOOLS.LIGHT. One light path for phone and web page fixes: a card marked "Path: light" has no plan stage, keeps the single-form output review, is refused at launch, at each code commit and at close unless every changed path is on one allow list and off its not list, and may change the words of an existing report text behind one words guard (RR-1109 to RR-1130).

**Board HEAD:** fb477afeaa7c7730a2239d590d64468c7a5ad71e. Every cite below was re-read at this head. The board head is now d63a5916d; since fb477afea only the card has changed. B0 re-reads every cite at the lane base.

**v3** folds plan review round 1 as ruled by grounder Sonnet-Grounder-547-Plan (docs/reports/reviews/task-547/GROUNDER-PLAN.md): every CONFIRMED fold, word for word where the grounder gave words. v2 folded RR-1130 (GROUNDER-RR1130-REPORT-WORDS-handback.txt, kind (a)).

**Card:** type build. Lane mctools547, label LANE-RECORDS, milestone m-3. This card runs on the full path and is not marked.

**Review form:** REVIEW_FORM is 'single' (scripts/hooks/check-lane-close.mjs:583). The lane makes in-out-single.txt; one reviewer is launched through `backlog-brief.mjs --reviewer`; a fix after Reviewed needs FIX-CHECK.md.

**Files line:** the card's line, unchanged (trap 10). backlog-fold.mjs, backlog-next.mjs and their tests are not on it. scripts/analysis/backlog-lane.mjs stays listed and unchanged; a listed path that is not staged is allowed.

Ids claimed: none

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

#### 0. Rulings (copied with rule-lists.mjs quote)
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

#### 1. What the code does today (settled by reading)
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

#### 2. The build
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

#### 3. Tests first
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

#### 4. Commits
Each commit carries `Task: task-547`, names rules in words, carries no M-n, LC-n, R-XX, INV-n or BOOT-1 token, and goes through the real hooks.
0. B0, read-only: re-read every cite at the lane base; confirm each fixture path is tracked and each fixture sha resolves.
1. rule-lists.json `light` and rule-lists.mjs (A), with A1-A4 and T1.
2. check-task-files.mjs (C), with C1. The hook is live from the next commit, so its test is green first.
3. check-lane-close.mjs (D), with L1-L2.
4. backlog-brief.mjs (E), with B1 and D1.
5. Spec 137 §7.1 (G), with S1, and the page if it moved.

Then: the station suite on the last work commit (practice 4), in-out-single.txt, the reviewer, TRIAGE.md, and the records-only close. The closing commit stages none of rule-lists.json, rule-lists.mjs or check-lane-close.mjs (protected paths, :1303). tableLaunchErrors (:1219) passes, because the launch Files line names the table. task-547's own close reads `pin.light` from the board (absent); that is harmless, since this card is unmarked.

#### 5. Size (GUESS)
About 100,000 characters of review diff (range 85,000 to 115,000): code about 42,000, tests about 53,000, spec about 5,500. This is under the two-part ceiling of Spec 137 §7.1. task-541's single-form diff was 116,949.

#### 6. Timing (AC8), nothing built
At each of the first three light folds, the orchestrator writes one row per card, starting with the card id and the fold sha (a re-run replaces that row), into ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt, from commit times:
- launch = L (`git log wf2/board --first-parent --reverse -S@lane-<lane> -- <card>`);
- fold = the board's "Merge wf2/<lane> ... fold task-N" commit;
- output review = the commit adding in-out-single.txt to the commit adding GROUNDER.md;
- each time from `git log -1 --format=%cI`.

The ten latest folded page cards get the same three figures once, at the first light fold. A defect he reports pauses light launches until he rules, recorded as a dated note in the rulings log.

#### 7. Not built (carried)
- The heavy drafts' items: AST check, SEC_WORDS on paths, mock sha, W1-W3, 12a-12g, the Elements block, caps, refusal patterns, the `expect(` count, the skip/only and pin-only-falls rules.
- task-548 (dropped into this card).
- Report kinds (d) to (h), which go to one full-path card, and an order-only guard.
- The picture tuner, Spec 08, tasks 540, 541 and 542.
- A backlog-next light label (cosmetic; the Spec paragraph tells the reader).
- Any change to backlog-fold.mjs or CLOSE_KEYS.
- An ordering rule between REPORT_PAGE_LAYOUT and loading cards.

#### 8. Halt rules
Report and stop if: a fixture path or sha is missing at the lane base; a test outside sections 3 and 7 goes red; the page moves after any commit but 5; a cite has moved.

#### Readers of the Files line (plan-readers.mjs --task task-547 at fb477afea)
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

#### Known traps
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

#### Failure paths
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

## Implementation Notes
2026-12-12: rewritten as the one light path card under RR-1120, RR-1121, RR-1126, RR-1127 and RR-1128 (the earlier text was the heavy draft he rejected). task-548 is dropped into this card.

2026-12-12 taken on the board at lane launch (lane mctools547, worktree /Users/brettpreston_macmini/Buildo-wt-mctools547, branch wf2/mctools547), RR-0240

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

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
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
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
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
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
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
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
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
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
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- (none)

## Prior reviews and lane reports
### task-547 (this task)
- docs/reports/reviews/task-547/FINDINGS-PLAN.md
- docs/reports/reviews/task-547/FOLD-CHECK.md
- docs/reports/reviews/task-547/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-547/GROUNDER-PLAN.md
- docs/reports/reviews/task-547/READERS-PLAN.md
- docs/reports/reviews/task-547/TRIAGE-PLAN.md
- docs/reports/reviews/task-547/seat-integration-1.md
- docs/reports/reviews/task-547/seat-reality-check-1.md
- docs/reports/reviews/task-547/seat-regression-1.md
### task-541 (dependency)
- docs/reports/reviews/task-541/FINDINGS-PLAN.md
- docs/reports/reviews/task-541/FOLD-CHECK.md
- docs/reports/reviews/task-541/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-541/GROUNDER-PLAN.md
- docs/reports/reviews/task-541/TRIAGE-PLAN.md
- docs/reports/reviews/task-541/seat-integration-1.md
- docs/reports/reviews/task-541/seat-reality-check-1.md
- docs/reports/reviews/task-541/seat-regression-1.md
- docs/reports/lanes/2026-12-11/mctools541/REPORT.md (lane report naming task-541)
### task-540 (dependency)
- docs/reports/reviews/task-540/FINDINGS-PLAN.md
- docs/reports/reviews/task-540/FOLD-CHECK.md
- docs/reports/reviews/task-540/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-540/GROUNDER-PLAN.md
- docs/reports/reviews/task-540/TRIAGE-PLAN.md
- docs/reports/reviews/task-540/seat-integration-1.md
- docs/reports/reviews/task-540/seat-reality-check-1.md
- docs/reports/reviews/task-540/seat-regression-1.md
- docs/reports/lanes/2026-12-11/mctools540/REPORT.md (lane report naming task-540)

## Dependencies
- task-541 TOOLS.PLAN - the plan-stage tools: a readers list, a failure-path checklist, mock and ruling values by script, ids re-checked at refresh, database steps state their grants (RR-1084, RR-1085) · status: BUILT
  final summary: task-541 (TOOLS.PLAN), lane mctools541. Commit 1 ce8a2a41b (P1): scripts/analysis/plan-readers.mjs, the readers list of a Files line, tests R1 to R7 with the replay of task-485 at 6a7d848e8. Commit 2 63b372af2: plan-prep review refuses an unexplained reader (READERS-PLAN.md written for the seats and grounder), a plan without the failure-path block or the Ids claimed line, a marked quote not in its source (rule-lists.mjs quote copies one), and a new table without its grants and RLS line; the planner and plan grounder brief lines; the Spec 137 7.6 dated note and seven case lines. Commit 3 d36d85d98 (P4): the launch gate re-checks every claimed id against the ids ledger (read only, HOME) and migrations/; the fold starts no refresh child for an ids-only refusal. Commit 4 d1d45b79a: the Spec 137 7.1 dated note. Every commit red first, then green through the real hooks. Output review in the single form: inputs dcb8f6274 (116,949 characters); review#1 (HIGH, the corrupted escape in laneNamed) fixed in 54a86a5a4, test ID4 red first, FIX-CHECK.md signed by the reviewer; review#2 and review#3 (LOW) piled. STATION PASS on da08bc4a4 after the fix.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-11/mctools541/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mctools541/TRIAGE.md
review#1 HIGH fixed 54a86a5
- task-540 TOOLS.PROCESS - the review switch (single reviewer by default, lens one value away), drifting pins in the commit quick run, no second output round, mechanical files, LOW and NIT piled, grounder dry run, fold at close (RR-1084, RR-1086) · status: BUILT
  final summary: task-540 (TOOLS.PROCESS), lane mctools540. Commit 1 f0fd6a606 (J): the loop gate exempts a pre-registration committed alone at the commit of a one-head merge (RR-1095). Commit 2 0f3816cf8 (A, H): the pin route runs drifting pin tests at the commit; the report-page expiry floor; budget re-measured within the unchanged limits (24.23 s, 35.02 s). Commits 3 and 4 joined 08573419f (B, D, E, G; ruled by Sonnet-Grounder-540-Split): a confirmed fix stands without round 2 (FIX-CHECK.md), LOW and NIT citing only docs/reports are piled by default, save-report --dry-run, and the review switch REVIEW_FORM (single by default, lens one value away, read at the launch commit). Commit 5 7219b7f16: the Spec 08 and Spec 137 dated notes and the several-lane id check in MCINC-8. STATION PASS on 7219b7f16; review range 166,378 characters; output review in the lens form (this lane's launch holds no REVIEW_FORM). Status BUILT, not DONE: DoD #7 (DONE evidence) and #9 (principles; the card names none) stay open.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-11/mctools540/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mctools540/TRIAGE.md
