# Review context for task-74 (1.1) written 2026-12-01 by backlog-brief.mjs (round 4)

## Task
task-74 1.1 Customer rule for implausible lot sizes (under 50 m2 or over 5,000 m2):...
status: BUILT · milestone: m-3 · assignee: @lane-BL-MB74 · labels: 1, plan:1.1, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, comp:DN

## Description
Full title: 1.1 Customer rule for implausible lot sizes (under 50 m2 or over 5,000 m2): not-evaluated state, shared constant

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day

Plan text at the snapshot: + RULED ONE-13 a: lots under 50 m2 or over 5,000 m2 show Not yet evaluated with one closed reason
landingPush: push 7
slicePart: (3)(5)
planNote: answers-738: status + RULED ONE-13 a: lots under 50 m2 or over 5,000 m2 show Not yet evaluated with one closed reason (ONE-13 a (operator answer page, MORNING-DECISIONS.md:738))
who (plan text): lane
element ids delivered: F2, H0

Plan: PLAN-74-v1 (2026-11-30), in the Implementation Plan section.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json, docs/reports/panels/MF-104.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-74 - 1.1-Customer-rule-for-implausible-lot-sizes-under-50-m2-or-over-5000-m2-....md, src/tests/report-lot-size-rule.logic.test.ts, src/lib/report-projection/project.ts, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/lib/parcels/consumer-lookup.ts, src/lib/parcels/what-we-checked.ts, src/tests/report-checked-producer.logic.test.ts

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
PLAN-74-v1, task-74 (1.1 Customer rule for implausible lot sizes). Read-only; nothing written in any repo. Commands run: greps, git log/show/diff reads, node one-liners reading JSON, and the rule-list resolver (read-only). No database, no test run.

#### 1. Tip and what the card does
Tip read: 7058e77cb on wf2/board (~/Buildo-wt-board; an ancestor of the board head ee19516c3, where the cited lines were re-read in round 1 and still hold). Card 9 read at ~/Buildo-wt-mcweb474 9d746dfcc. Task-479 and task-480 read from their task files (task-479 :54, task-480 :29 and :94, the two equal).

What the card does, in one line: a lot whose stored size is under 50 m2 or over 5,000 m2 shows every option as Not yet evaluated, with one closed reason and its sentence, and no number, on every customer read (web, phone, Tracked Lots), through the one shared projection. Nothing else changes: the window, the logic variables, the search card, the pipeline, the database and the phone code are already right or out of scope.

Go-ahead: RR-0607 (MORNING-DECISIONS.md:3118-3119) "yes to task 94 and 74".

Operator rulings of 2026-11-30 that settle plan questions are pasted in section 8 (RR-0612 2a and 2b, with his words and the questions as put to him).

The ruling that sets 50 and 5,000 (found; not an open question):
- ONE-13 a, operator answer page, 2026-11-18, MORNING-DECISIONS.md:738 "ONE-13 a" (in the line of answers saved from the answer page).
- Recorded as backlog/decisions/decision-37 - RR-0167-Answer-ONE-13.md: Context "Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a)"; Decision: Operator, verbatim, 2026-11-18: "ONE-13 a"; Supersedes: RR-0032.
- The option he chose, ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md:42 (grep gives line 42; the plan first said :41, and the card cites the heading at :39) "(a) Outside the bounds the customer page shows the not-evaluated state with one closed reason text and no number; the same constant (project.ts:75) is read by the customer projection."
- The bounds themselves first came from operator D-7 a for the admin preview (src/lib/report-projection/project.ts:87 "operator D-7 a, reality F-3: 4,297 lots under 50 m², 1,923 over 5,000 m²; ONE-13 a").

**Rule lists.** `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1 --files "<the line in section 6>"`, executed: eng-all, surface-136, plan-protocol, inc-1, ms-1. Exempt: none. Unmatched: none. (`--letter 1-D` is refused: no increment document for group 1-D in rule-lists.json; the task's label is `1`.)

#### 2. Premises (file:line)
P = src/lib/report-projection/project.ts. PR = scripts/surfaces/_schema/report-presentation.json.

Card premises:
1. "under 50 m2 or over 5,000 m2" is ruled. TRUE: decision-37 and MD:738 above.
2. "not-evaluated state" for the customer is owed. TRUE (not built): P:304 `lot_size_implausible: lotSize !== null && (lotSize < LOT_SIZE_PLAUSIBLE_M2.min || lotSize > LOT_SIZE_PLAUSIBLE_M2.max),` sets only the admin lineage flag; the option loop P:242-251 never reads the lot size, so an out-of-window lot with permitted rows shows its numbers. The task-372 lenses said so: docs/reports/lanes/2026-11-20/BL-FIXPROJ/review/out-lens/o-compliance-136.txt:9 "no diffed line maps an out-of-window lot to not_evaluated".
3. "shared constant". ALREADY DONE (task-372 FIX.PROJ and task-454): P:89 `export const LOT_SIZE_PLAUSIBLE_M2 = Object.freeze(pinnedWindow(seed ..., 'maxbld_report_lot_size_implausible_min_sqm', 'maxbld_report_lot_size_implausible_max_sqm'));`. The seed rows are scripts/seeds/logic_variables.json:8192-8211 (`"default": 50`, `"min": 50`, `"max": 50`; `"default": 5000`, pinned), group "MaxBLD Lot Size", registered in scripts/generate-logic-variable-groups.mjs:1345-1346 and src/features/admin-controls/generated/logic-variable-groups.json:1284-1285, listed in docs/reference/logic-variables-registry.md:964-965. The search side reads the same constant: src/lib/parcels/consumer-lookup.ts:27 `import { LOT_SIZE_PLAUSIBLE_M2 } from '@/lib/report-projection/project';` and :228 `return n !== null && n >= LOT_SIZE_PLAUSIBLE_M2.min && n <= LOT_SIZE_PLAUSIBLE_M2.max;`.
4. "with its migration". ALREADY DONE by design, none owed: the projection reads the pinned seed, never the database (src/lib/report-projection/pinned-settings.ts header "a pinned value cannot differ from its seed row, so the committed seed ... is the value"); the seed description says "No DB mirror row is owed: the seed loader inserts the key at the next npm run migrate (task-372, MD:1476)"; scripts/migrate.js:322 "ON CONFLICT DO NOTHING".
5. SITTING.md's constant at "src/lib/admin/report-preview-live/project.ts:75". STALE: moved to P:89 and turned into two pinned logic variables.
6. The cited source hashes. STALE: REGISTER.md is now sha256 4ce273f34f0f (card: d00645a28c44), SITTING.md 0ff3b4ba8a91 (card: e9449157a14b). The cited lines still say what the card quotes (REGISTER.md:23 "| R20 | A | Report: lot-size plausibility (customer path)"; SITTING.md:39 "### Q3. Customer rule for implausible lot sizes").
7. "element ids delivered: F2, H0". TRUE: F2 is report-page.json:1813 (`lot.size`, field lot_size_sqm); H0 is report-page.json:1947 (`sheet.record`, field lot_size_sqm). These are the two numbers the ruling's "no number" removes besides the option numbers.
8. dependency TASK-62. TRUE, it is DONE (task-62 file :4 `status: DONE`).
9. due_date 2026-11-26, "landingPush: push 7". STALE (past date; push numbering not checked). Both landing commits are for push 7, the card's landingPush; what else push 7 carries (contents, suite, gates, trailers, the operator tty step) is not this card's to list, and the past due date is the orchestrator's to move.
10. Estimate "0.5 day". TRUE for the code; the golden restamp adds an hour.

How things are today:
- Where lot area is read for a report: the parcels read src/lib/report-projection/read-stored.ts:28 `const PARCEL_SQL = \`SELECT id, parcel_id, zoning_zn_string, lot_size_sqm, ...`; P:92 `const LOT_SIZE_COLUMN = 'lot_size_sqm';`, P:287 `const lotSize = num(lot.columns[LOT_SIZE_COLUMN]);`; the page shows it at `lot.size` and `sheet.record` (parcels source, P:276 `if (b.source.kind === 'parcels') n = num(lot.columns[b.source.column]);`). The loading screen line is separate: src/lib/parcels/what-we-checked.ts:119-120 `if (area !== null && Number.isFinite(area) && Math.round(area) >= 1) out.push({ key: 'area', value: fmtArea(area) });`.
- Other bounds near lot area: only the data-quality pair scripts/lib/assert-parcel-sanity-fields.js:71-72 (`parcel_sanity_lot_size_min_sqm` 40, `parcel_sanity_lot_size_max_sqm` 100000), a pipeline sanity check, not this rule. No 5000 near lot area in src/lib, src/app, mobile/src, mobile/app, scripts/lib or migrations (grep: only P:87 comment). Nothing in scripts/seeds/bylaw/switchboard.json.
- How a not-evaluated reason is produced, stored and shown today:
  - Pipeline reasons are written on Layer 3 rows: scripts/lib/maxbld-scenario-status.js:70 `return done(\`not_evaluated:${gate}\`);`, :73 `'not_evaluated:no_existing_house'`.
  - A producer-decided reason exists, the precedent for this card: P:157 `export const NOT_IN_ENGINE_POPULATION = 'not_in_engine_population';`, set per option at P:250 `reason: shownAs === 'not_evaluated' && noEngineRows ? NOT_IN_ENGINE_POPULATION : null`, ruled in Spec 126 section 11a.3 dated note 2026-11-12 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:809 "the closed list gains one `not_evaluated` reason, `not_in_engine_population`, which displays as "Not yet evaluated"").
  - Shown: P:259-261 `const reason = options[b.section]?.reason ?? (...)`, `const sentence = reason ? STATUS_TEXT[\`not_evaluated:${reason}\`] : undefined;` into the option's `oN.panel.reason` key.
  - The display text registry: PR:16-28 `status_text`, e.g. PR:26 `"not_evaluated:not_in_engine_population": "Not yet evaluated",`. PR is GENERATED by scripts/surfaces/_schema/seed-report-v2.mjs (:600 holds the same line; `--write` regenerates, `--check` refuses a hand edit at :699 `GEN-HAND-EDIT`).
  - Report page states: one projection for every read (read-stored.ts:150 admin preview, :172 the customer record read, src/lib/parcels/report-compute.ts:109 the on-demand compute).
  - Search page: ALREADY DONE for the card's area, consumer-lookup.ts:222 "RR-0444 2c ... "The lot card shows "Not available" for an implausible area"".
  - Phone: computes nothing; it draws the view the server builds, src/app/api/parcels/lookup/types.ts:152-153 "the mobile report page VIEW, built on the server by MF-57's core (pageViewOf(buildPage(response), {target: 'mobile'}) ...". No phone file changes.
- Tests that pin neighbouring behaviour (all must stay green unedited): src/tests/admin-report-preview-live.logic.test.ts:382-399 (R-2 no-row lots, reason and "Not yet evaluated"; its lot is golden-25 KEY[0], and all 25 golden lots are 156.63 to 947.38 m2, computed, so inside the window) and :461-464 (the flag at 49.9, 50, 395.6, 5000, 5000.1); src/tests/surfaces/engine-inputs-bind.logic.test.ts:36-37; src/tests/report-projection-settings.logic.test.ts:58 `expect(LOT_SIZE_PLAUSIBLE_M2).toEqual({ min: 50, max: 5000 });`; src/tests/consumer-parcel-lookup.infra.test.ts:384-400 (ST3); src/tests/control-panel.logic.test.ts:269-270; src/tests/surfaces/report-golden-parity.logic.test.ts:77-83 (fingerprint fresh, green again after the restamp).

Found beyond the card:
- PR is a fingerprint input of 105 goldens: 72 in src/tests/fixtures/surfaces/report/ (all but states.json), 32 in src/tests/fixtures/report-page/ (top level only, not props/), and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json. Any PR edit stales them. Precedent: commit f00af29ed (task-411) "105 goldens restamped, fingerprint only", with the repo's own tools (`npx tsx scripts/surfaces/report-capture.ts`, then `report-page-capture.ts`) and a proof file docs/reports/red-evidence/task-411/restamp-fingerprint-only.txt "other changes: 0".
- The settings sha that stamps records hashes the step's config only (src/lib/report-projection/settings-sha.ts header), not these two keys or PR, so no stored record goes out of date and nothing is recomputed.
- Several paths are under the frontend globs (mcbylaws/protected-paths.json `frontend`: scripts/surfaces/**, src/tests/fixtures/surfaces/**), so the card needs an MF id and a queue row. ~/Buildo-scratch/ids holds MF-103 as the highest claim (task-479); this card claims MF-104.

#### 3. Commits in order (tests red first, real hooks)
0. Queue row MF-104 in .cursor/MCFRONTEND-QUEUE.md (append at the end; "Next free id" line set to the highest), scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json (expected moves: the golden 25 move 0 values; a planted out-of-window lot moves every option that would be shown, or is already not evaluated, to not_evaluated with reason lot_size_implausible (hidden options stay hidden, default i) and loses lot.size and sheet.record; in-window and null-size lots move 0), docs/reports/panels/MF-104.json, and a dated note on the task file (backlog CLI) quoting RR-0607, ONE-13 a with decision-37, SITTING.md:42 option (a), RR-0612 2a and 2b with the carried defaults i to v of section 8, a line saying out loud that a lot with no recorded size stays as today (default v), and the answers to section 8. The prereg names the expected move of reason counts: on out-of-window lots not_in_engine_population becomes lot_size_implausible, and a stored reason sentence (for example the semi prompt or no existing house) is replaced by Not yet evaluated, about 6,200 lots at most (4,297 under, 1,923 over, from the comment at P:87, not re-read). The lane also reads the report page row of Spec 126 section 11b.3 and the 11b.7 amendments (fe.53) and quotes any ruling that constrains it.
1. The reason sentence in the registry. Red: new src/tests/report-lot-size-rule.logic.test.ts case L1: PR `status_text["not_evaluated:lot_size_implausible"]` is exactly "Not yet evaluated", the bare words of RR-0578 and of the existing not_in_engine_population line (default ii; no digit, fe.05: no number in content text). Then one line in seed-report-v2.mjs status_text, `node scripts/surfaces/_schema/seed-report-v2.mjs --write` (PR regenerated), `--check` clean, `node scripts/analysis/report-schema.mjs --check` clean, then the two capture tools restamp the 105 goldens. Before any edit, `node scripts/surfaces/_schema/seed-report-v2.mjs --check` is run on the tip and must be clean (--write rewrites four generated files). The proof file is docs/reports/reviews/task-74/restamp-fingerprint-only.txt (the review folder is always allowed by scripts/hooks/check-task-files.mjs:70; docs/reports/red-evidence/ is on no Files line and the hook would refuse it). The capture tools rebuild every rendered tree, so the proof compares byte for byte, against the post-task-474 tip, everything except the fingerprint object in all 105 goldens, in the props files of src/tests/fixtures/report-page/props/ that the tool also rewrites, and in web_landing.sample.json, as the task-411 proof does; it must read "other changes: 0". Lands after card 9 folds (section 6).
2. The rule in the projection. Red, same new test file:
   - L2: a lot at 49.9, 5000.1, 0.4 and 22820 m2 with permitted, computed rows for every option: `response.not_evaluated` equals every option id, `hidden` is empty, no option number key is sent, every `oN.panel.reason` is the L1 sentence, `lineage.options[*].reason` is `lot_size_implausible`, `lineage.lot_size_implausible` stays true. The same call is the admin preview's, so the admin preview shows the same not-evaluated page and its `lineage.fields` still carry the stored computed rows (no target carve-out; the admin reads the numbers in the lineage table). Inputs are typed with the exported StoredRow and LotStamp of P through one local helper, as the host test does (src/tests/factories.ts holds app-domain mocks, none of the projector's input). Proves the ruled state and the one closed reason.
   - L3: the same lots send no `lot.size` and no `sheet.record` (RR-0612 2a: the lot's own size is hidden too). Proves "no number" (F2, H0).
   - L4 (guard): at 50, 5000, 395.6 and null size the response equals today's (options shown, numbers and lot.size sent; a lot with no recorded size stays as today, default v), plus one fast-check property over sizes (fast-check is already in package.json; Spec 00 12.12): below the minimum or above the maximum every option is not_evaluated with the reason and no number, inside the window the response equals today's. Green before and after; proven red by a planted `<=` in a throwaway edit, kept as red evidence in docs/reports/reviews/task-74/. Proves the window is inclusive and nothing else moves.
   - L5 (RR-0612 2b: the lot-size reason always wins): an out-of-window lot with no rows, a gated lot and a part-stored lot (rows carrying a stored reason such as no_existing_house or needs_user_input) carry `lot_size_implausible` on every option, over any stored reason, because the producer reason is read first (P:259); the same lots inside the window keep their stored reasons. An in-window no-row lot keeps `not_in_engine_population` (already pinned at admin-report-preview-live :382-399).
   - L6 (default i): stored hidden statuses (not_permitted, not_applicable, not_buildable) on an out-of-window lot stay hidden, in neither the list nor the count (fe.41); the order is gated, then hidden, then the lot-size reason on the options left. Proves the rule never shows an option that is hidden today.
   - L7: `buildPage` then `pageViewOf` for all four targets (mobile, web, admin, pdf; TARGETS in report-checks.mjs), in memory with no new golden, carry the sentence for each option, and the `lot.size` and `sheet.record` parts, wherever a target draws them, read the page's dash (core.ts:531) and no lot size number. The phone's own path is also run: `mobilePageView(projectStoredPage(...).response)` (report-page.ts:69, the call at lookup-flow.ts:140) must not throw and must carry the same. Proves it is shown on every target and on the phone path, with no front-end change.
   - L8: `LOT_SIZE_IMPLAUSIBLE === 'lot_size_implausible'` and the registry key is built from it (the engine-inputs-bind pattern).
   - L9: the Tracked Lots read (the list reads each row through storedSize, tracked.ts:143, then readStoredRecord and the one projection): `pickRowOption` (tracked.ts:114, which skips every option not shown, :117) on the lineage of an out-of-window lot returns no option and maxBuild null, so the row reads Not yet evaluated (tracked.ts:20) with no number. Proves Tracked Lots cannot leak a number.
   - L10: the lookup response (default iv): `assembleConsumerPayload` for an out-of-window lot sends lot_size_sqm and lot_size_sqft as null, and for in-window lots as today (consumer-parcel-lookup-legacy-hide.logic.test.ts:83-84 stays green). L11 (default iii): `lotLines` for an out-of-window lot has no area line, and for an in-window lot as today. L12: one `it.todo` naming the owner-entered size (see UNVERIFIED), so the card that turns the entry on cannot miss it.
   Then, with the related-tests run of Spec 00 section 10.2 on src/lib/report-projection/project.ts made before and after the edit (P is imported by consumer-lookup.ts, an API-route reader; every test it pulls in is must-stay-green), P: export `LOT_SIZE_IMPLAUSIBLE`; compute the flag once before the option loop from `LOT_SIZE_PLAUSIBLE_M2` (the existing data window, no new number); when set, every option that would be shown, or is already not_evaluated, is `not_evaluated` with that reason (hidden options stay hidden, default i), nothing in `shownPermitted`, and parcels-sourced numeric parts of `lot_size_sqm` are not sent; the lineage flag reuses the same value; the `Lineage.options` comment names the second producer reason; the comment at P:87 (outside them the banner flags it) is edited to say the customer report shows Not yet evaluated outside the window and the admin lineage keeps the flag. Spec 126 section 11a.3 dated note after the last dated note of that section (:812 at the board head; dated notes run in date order, and the :809 note, the not_in_engine_population precedent, is named in it): the closed list gains `lot_size_implausible`, ONE-13 a, decision-37, RR-0607, RR-0612 2a and 2b (the lot-size reason always wins), and the lookup and loading-line withholds. The note goes in Spec 126, the source; Spec 136 fe.39 is GENERATED from Spec 135 and is not hand-edited, and FE-39 says a new reason, not_in_engine_population, naming one reason and not a closed list, so neither is edited. Task file status in the same commit.
3. None: question 3 is built in commit 2 (default iii) and question 4 stays B (the seed descriptions are left).
Handlers, routes, the record write, the meter and the phone do not change. The two small code edits outside P are one line in src/lib/parcels/consumer-lookup.ts (default iv, L10) and one line in src/lib/parcels/what-we-checked.ts at :120 (default iii, L11), each reusing LOT_SIZE_PLAUSIBLE_M2; both files join the Files line.

#### 4. Proof by pictures (before the operator looks)
- Built side: the web report and phone view are server-built JSON (pageViewOf); L7 is the proof that both carry the sentence and no lot number. No screenshot tool is added (none needed; the goldens are trees, Spec 126 11a.7 "a screenshot is never a golden").
- If the operator wants to see it: the admin preview page (src/app/admin/report-preview/page.tsx) on the test stack with one out-of-window lot id, captured by hand; nothing added to the repo.

#### 5. Readers and pins of what moves (RR-0570)
ON: the new test file; P; seed-report-v2.mjs and PR; the 105 goldens (fingerprint only); Spec 126 11a.3; the queue file; the task file.
OFF, run and must stay green unedited: admin-report-preview-live.logic.test.ts (:382-399, :461-464, B1, B2, G25, INV), engine-inputs-bind.logic.test.ts, mcfront-proof.infra.test.ts (the fe.15 canaries a-f, a standing test that runs on every push), report-projection-settings.logic.test.ts, consumer-parcel-lookup.infra.test.ts ST3, control-panel.logic.test.ts, report-golden-parity.logic.test.ts, the customer read and record tests (report-compute, report-record, report-page), the lookup route and its meter pin (route.ts:125, parcels-lookup-page.logic.test.ts:176), consumer-parcel-lookup-legacy-hide.logic.test.ts, what-we-checked and its test, the phone tests (no phone file moves).
OFF by scope: scripts/seeds/logic_variables.json and docs/reference/logic-variables-registry.md (question 4, B), scripts/lib/maxbld-scenario-status.js and the Layer 3 step (question 5, dropped). The search card in consumer-lookup.ts was already right; only its lookup areas lines change (default iv), and what-we-checked.ts changes by one line (default iii).

#### 6. Files line
Overlap check (each of my 45 paths, the 43 first cut plus the two of round 1, against the three Files lines, folder entries matched as prefixes, computed):
- task-479: shares only .cursor/MCFRONTEND-QUEUE.md.
- task-480: shares only .cursor/MCFRONTEND-QUEUE.md. The two paths of round 1 (consumer-lookup.ts, what-we-checked.ts) are on none of the three Files lines; task-480 reads what-we-checked.ts:105-129 for its loading screen redraw but does not edit it, and the one-line window test at :120 does not touch what it redraws, so no order is needed between them. Its fixtures are src/tests/fixtures/report-page/props/ and mobile_parcel_search/semi folders; none of mine (the 32 report-page files are top level, listed by name).
- task-474: shares .cursor/MCFRONTEND-QUEUE.md; docs/specs/02-web-admin/126_maxbld_surface_standard.md (its branch hunks are at :1000, :1017, :1086; mine is one dated note in 11a.3 near :810, disjoint); src/tests/fixtures/surfaces/report/ (inside its folder entry src/tests/fixtures/surfaces/; its branch changes no report golden, only web_landing goldens); scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (inside its folder entry; its branch rewrites 112 lines of that file but not the report-presentation fingerprint line).
Order: commit 0 and commit 2's code and test may be built now in the lane's worktree; build commit 1's registry line first there, so L2 is red on the missing rule and not on a missing registry key. Commits 1 and 2 land after task-474 folds to wf2/board (task-474 changes scripts/surfaces/report-page-capture.ts, the tool commit 1 runs, and web_landing.sample.json, so a restamp run before the fold would use the old tool and conflict on the sample); commit 1 runs the two capture tools on that tip (never a hand edit, never a merge of fingerprint lines), so the restamp sees card 9's final sample. The queue file is append-only by ordering, as for the other three cards.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json, docs/reports/panels/MF-104.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-74 - 1.1-Customer-rule-for-implausible-lot-sizes-under-50-m2-or-over-5000-m2-....md, src/tests/report-lot-size-rule.logic.test.ts, src/lib/report-projection/project.ts, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/lib/parcels/consumer-lookup.ts, src/lib/parcels/what-we-checked.ts

#### 7. Database step
None. No migration (premise 4: the window is a pinned seed read by the code; the seed loader is insert-only, migrate.js:322). No re-run: the rule is applied at read time by the projection, and no record stamp moves (settings-sha.ts hashes the step config only). Nothing to rehearse on the test stack; nothing waits for a dev GO. Question 5 B is the only answer that would add a database job.

#### 8. Open questions for the operator
1. Which reason wins when a lot is out of window AND has no stored rows, or is gated. A (recommended): the lot-size reason, always; it is a fact of the lot that no later engine run fixes, and the ruling says "one closed reason". Cost: none beyond L5. B: the engine or gate reason first, lot size only on lots with rows. Cost: the same lot's reason changes when its rows arrive; one more test case.
2. The sentence words (not ruled; the ruling fixes only "Not yet evaluated"). A (recommended): "Not yet evaluated: the recorded size of this lot is outside the range we can check." B: "Not yet evaluated" alone, the same words as not_in_engine_population (the reason stays distinct in the admin lineage). Cost: one line either way; no digits in either (fe.05).
3. The loading screen line "Lot: <area>" (what-we-checked.ts:119-120) still shows an out-of-window area before the report opens. A (recommended, minimum): leave it; the ruling names the report page and the search card already says "Not available" (RR-0444 2c). B: hide it with the same window. Cost of B: what-we-checked.ts and its test join the Files line, about an hour; the loading_checked goldens may move by value (not checked).
4. The two seed descriptions still say "A lot outside the window sets the admin lineage flag lot_size_implausible" (logic_variables.json:8197, :8207), which becomes incomplete. A (recommended): restate them in ONE-13 a's words in commit 2. Cost: scripts/seeds/logic_variables.json (a protected path) and the generated docs/reference/logic-variables-registry.md (npm run logic-vars-docs) join the Files line; no database effect (the loader never overwrites). B: leave them; a plan lens will flag it as the task-372 lens did (o-compliance-doc16.txt:10).
5. "Stored": this plan decides the reason at every read from two stored facts (the lot's size and the pinned window), exactly as not_in_engine_population is decided; it is not written onto Layer 3 rows. SITTING.md:42 option (a), which he chose, puts the check in "the customer projection". A (recommended): as planned. B: a Layer 3 gate writes not_evaluated:lot_size_implausible into the rows (scripts/lib/maxbld-scenario-status.js, a layer23 protected path; two new step settings; a full Layer 3 re-run rehearsed on the test stack and then his typed GO on dev). Cost of B: about two more days and a database job.

Answers after plan review round 1 (they replace the recommended marks above; the questions stay as asked). RULED by the operator, RR-0612 (2026-11-30, MORNING-DECISIONS.md:3139-3142), his words verbatim: "1. a 2.a. y 2b. yes 3. yes 4. yes 5. yes 6. change to 8 house types". The questions as put to him, recorded beside his words: 2a "task-74: does "no number" include the lot's own size at the top of the report: yes = hidden too"; 2b "lot-size reason always wins over a more specific reason (recommended) : "yes"". So question 1 is ruled (A: the lot-size reason always wins, over a stored reason too, on gated, part-stored and no-row lots; L5), and the lot's own size is hidden too (lot.size and sheet.record; L3 stays). The reading that 2b yes is the recommended answer is the orchestrator's, not his words. CARRIED DEFAULTS, not rulings: these were stated to him as the defaults that apply unless he objects, and he did not object. (i) Options hidden today (not_permitted, not_applicable, not_buildable) stay hidden; the lot-size reason applies only to options that would otherwise show or are already not evaluated (L6); wherever this plan says every option, read that. (ii) The sentence is the bare words Not yet evaluated, as RR-0578 and the existing not_in_engine_population line (question 2 B; no added explanation). (iii) The loading screen Lot line is hidden for an out-of-window lot with the same window constant (question 3 B): one line in what-we-checked.ts with a test; that file is on none of the three other Files lines, so no order is needed. (iv) The lookup response withholds lot_size_sqm and lot_size_sqft when the lot is out of window: one line in consumer-lookup.ts with a test. (v) A lot with no recorded size stays as today (options shown, numbers sent). Question 4 is built as B: the seed descriptions stay (they say the admin lineage flag is set, which stays true) and the comment at P:87 is edited. Question 5 is answered by the option he chose (SITTING.md:42 option (a): the check is in the customer projection): A, and B is dropped.

#### 9. Size
Two commits after commit 0. 2 code files (one line in the generator, about 15 lines in P), 1 generated registry, 105 goldens restamped by tool (fingerprint only), 1 new test file, 1 spec note, queue, prereg, panel, task file. Half a day to one day. No migration, no API route, no phone file.

#### 10. UNVERIFIED
- The counts of affected lots (4,297 under, 1,923 over: P:87; 1,926 over: REGISTER.md:23). No database was read.
- That `report-schema.mjs --check` stays clean after the PR edit (task-411 also regenerated docs/reference/maxbld-report-v2-schema.md, but it changed a formats note, not status_text). If it reports drift, that file joins the Files line.
- That the two capture tools restamp only fingerprints here (the 105 count is the files carrying the PR fingerprint; content change 0 is expected, not run).
- That `pageViewOf` renders the panel reason on the mobile target for a not-evaluated option (L7 settles it).
- Metering, read now and not unverified: the meter keys on the legacy cost menu, not on the page. route.ts:125 sets meter not_evaluated when hasEvaluatedOption(body.parcel) is false, and the menu is null for every lot (consumer-lookup.ts:163), so no report is counted today, in window or out; this card changes none of it. Later-card question, no code here: when MB-94 or MB-44 puts scenario lines in the menu, should an out-of-window lot count against the monthly allowance? The operator's 1 b 2 a (2026-11-12) says a report whose sizes and costs read Not yet evaluated costs nothing, so likely no; the pin at parcels-lookup-page.logic.test.ts:176 names its owner.
- Owner-entered size: this rule reads parcels.lot_size_sqm only (P:287); the owner entry is read only as input_stamp (read-stored.ts:45-49), and its window (user_lot_size_min_sqm 46.45, user_lot_size_max_sqm 4645.15) differs from 50 and 5,000. The entry is off today. The card that turns it on must decide which size the rule reads; the one it.todo of L12 pins that, and this plan is not widened.
- MF-104 free at cut time; card 9's later rework could add files.
- No test was run.

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/src/lib/report-projection/project.ts
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/surfaces/_schema/seed-report-v2.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/surfaces/_schema/report-presentation.json
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/admin-report-preview-live.logic.test.ts
- /Users/brettpreston_macmini/Buildo-wt-board/docs/specs/02-web-admin/126_maxbld_surface_standard.md

Plan review round 1: 40 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-74/GROUNDER-PLAN.md; triage docs/reports/reviews/task-74/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded CARRIED DEFAULTS, no
plan-compliance-inc-1#2 MED folded stay hidden, in neit
plan-compliance-ms-1#8 MED folded CARRIED DEFAULTS, no
plan-compliance-plan-protocol#7 MED folded the bare words of RR
plan-compliance-plan-protocol#8 MED folded Both landing commits
plan-compliance-surface-136#5 MED folded read the page's dash
plan-compliance-surface-136#7 MED folded mcfront-proof.infra.
plan-engineering-eng-all#1 HIGH folded with the related-tes
plan-engineering-eng-all#6 MED folded The same call is the
plan-error-paths#1 MED folded Proves Tracked Lots
plan-error-paths#2 MED folded The same call is the
plan-ux#1 HIGH folded Proves Tracked Lots
plan-ux#2 HIGH folded read the page's dash
plan-ux#3 MED folded The two small code e
integration#1 HIGH folded the proof compares b
integration#2 MED folded The two small code e
integration#3 MED folded the meter keys on th
integration#4 MED folded the proof compares b
reality-check#1 HIGH folded The two small code e
reality-check#2 MED folded The two small code e
reality-check#3 HIGH folded the meter keys on th
reality-check#4 MED folded read the page's dash
reality-check#5 MED folded Proves Tracked Lots
reality-check#6 MED folded this rule reads parc
regression#1 HIGH folded CARRIED DEFAULTS, no
regression#2 HIGH folded RR-0612 2b: the lot-
regression#3 HIGH folded stay hidden, in neit
regression#4 MED folded the comment at P:87
regression#5 MED folded read the page's dash
regression#6 MED folded the proof compares b

## Implementation Notes
Dated note 2026-11-18 (M-246, prior text kept; RR-0167 · task-74 · Backlog; operator, verbatim: "ONE-13 a")

2026-11-30 taken on the board at lane launch (lane BL-MB74, worktree /Users/brettpreston_macmini/Buildo-wt-mb74, branch wf2/mb74), RR-0240

Dated note 2026-11-30 (M-246, prior text kept; MF-104 · McFrontend queue · lane BL-MB74, task-74, commit 0 of PLAN-74-v1 section 3). The rulings this card rests on, verbatim: RR-0607 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3119) "yes to task 94 and 74"; ONE-13 a (RR-0167, backlog/decisions/decision-37, MORNING-DECISIONS.md:738) "ONE-13 a", the option he chose at ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md:42 "(a) Outside the bounds the customer page shows the not-evaluated state with one closed reason text and no number; the same constant (project.ts:75) is read by the customer projection."; RR-0612 (MORNING-DECISIONS.md:3140) "1. a 2.a. y 2b. yes 3. yes 4. yes 5. yes 6. change to 8 house types": 2a, the lot's own size is hidden too (lot.size and sheet.record); 2b, the lot-size reason always wins over any stored reason (the reading that yes is the recommended answer is the orchestrator's, not his words). Carried defaults (stated to him, not objected to, not rulings): (i) options hidden today stay hidden; (ii) the sentence is the bare words Not yet evaluated; (iii) the loading-screen Lot line is hidden for an out-of-window lot; (iv) the lookup response withholds lot_size_sqm and lot_size_sqft for an out-of-window lot; (v) a lot with no recorded size stays as today: its options show and its numbers are sent. Answers to plan section 8: question 1 A (RR-0612 2b); question 2 B (default ii); question 3 B (default iii); question 4 B (the seed descriptions stay; the comment at project.ts:87 is edited); question 5 A (SITTING.md:42 option (a), the check is in the customer projection; B dropped). Commit 0 adds the MF-104 row (.cursor/MCFRONTEND-QUEUE.md; Next free id MF-105 by dated note; ids claimed ~/Buildo-scratch/ids/MF-104 and round-219), scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json (round 219; no by-law move; report moves in expected_other_moves) and docs/reports/panels/MF-104.json. Spec 126 section 11b.3 (126:969) and 11b.7 row A4 (126:1060) were read (fe.53): no row there constrains the rule; Spec 126:63 (not_evaluated always shown; closed status list) and the 11a.3 note at 126:809 are the constraints. Order (plan section 6): commits 1 and 2 land after task-474 (card 9) folds to wf2/board.

2026-11-30 (lane BL-MB74, build): commit 1 red attempt, L1 alone in src/tests/report-lot-size-rule.logic.test.ts with the task file staged; the pre-commit related run refuses it (no status_text line for not_evaluated:lot_size_implausible on the tip). Red output kept at docs/reports/reviews/task-74/red-L1.out.

2026-11-30 (lane BL-MB74, build): commit 2 red attempt, L1-L12 in src/tests/report-lot-size-rule.logic.test.ts with the task file staged, the commit 1 registry line built first in the worktree (seed-report-v2.mjs --write, --check clean; report-schema.mjs --check clean) so L2 is red on the missing rule; the pre-commit related run refuses it. Red output kept at docs/reports/reviews/task-74/red-L2-L11.out.

2026-12-01 (lane BL-MB74, build): commit 1 on the post-task-474 tip (wf2/mb74 fcf27465a = merge of wf2/board 1c2a4b20c). seed-report-v2.mjs --check and report-schema.mjs --check clean on that tip (RS-0..RS-11 PASS). Commit 1 lands L1 alone in src/tests/report-lot-size-rule.logic.test.ts (red: docs/reports/reviews/task-74/red-L1.out), the status_text line not_evaluated:lot_size_implausible = Not yet evaluated in seed-report-v2.mjs, report-presentation.json regenerated by --write (1 line), and the 105 goldens restamped by report-capture.ts (72) then report-page-capture.ts (32 page goldens and web_landing.sample.json), fingerprint only; byte proof docs/reports/reviews/task-74/restamp-fingerprint-only.txt: other changes: 0 (props files changed: 0). Green: the landed commit's hook tail.

2026-12-01 (lane BL-MB74, build): commit 2, the rule. L2-L12 added to src/tests/report-lot-size-rule.logic.test.ts (red: docs/reports/reviews/task-74/red-L2-L11.out, the registry line on disk and no rule, 36 failed at designed assertions; L4 guard red by a planted <= at the minimum, docs/reports/reviews/task-74/red-L4-planted.out). Code: src/lib/report-projection/project.ts exports LOT_SIZE_IMPLAUSIBLE and tests the window once per lot (gated, then hidden, then the lot-size reason on the options left; the reason wins over every other; lot.size and sheet.record not sent; the lineage flag reuses the value); src/lib/parcels/consumer-lookup.ts withholds lot_size_sqm and lot_size_sqft outside the window (default iv); src/lib/parcels/what-we-checked.ts sends no area line outside the window (default iii). Spec 126 11a.3 dated note 2026-11-30. npm run typecheck and eslint clean. Green: the landed commit's hook tail (related run of the staged files).

2026-12-01 (lane BL-MB74, build): Files line gains src/tests/report-checked-producer.logic.test.ts (by the backlog CLI, description Files line). Commit 2's first attempt was refused by the pre-commit related run: N-2 at report-checked-producer.logic.test.ts:214 (task-267) expected a 0.6 m2 lot to show the area line "6 sq ft · 1 m²"; default iii hides it outside the window. The orchestrator decision of 2026-12-01 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3319, not a ruling; pre-approved-decision criteria) rules the pin stale under RR-0612 item 2a (MORNING-DECISIONS.md:3140, the lot's own size is hidden outside the 50 to 5,000 m2 window). Test-only edit of N-2: 0.4 m2 still has no area line; 0.6 m2 now has no area line; the LOT fixture size 246.40 m2 keeps the sq-ft-first format "2,652 sq ft · 246 m²" that the task-267 comment protects. No code change.

2026-12-01 (lane BL-MB74, close): AC evidence. #1 prereg-MF-104-1.json committed alone in commit 0 42e543fcf. #2 L1-L12 are in PLAN-74-v1 section 3 and the plan was reviewed at plan altitude (docs/reports/reviews/task-74/plan-*.txt, GROUNDER-PLAN.md, TRIAGE-PLAN.md). #3 the brief's Write scope section (~/Buildo-scratch/lanes-20261130/BL-MB74/BRIEF.md). #4 plan lens set: plan-compliance-{inc-1,ms-1,plan-protocol,surface-136}, plan-engineering-eng-all, plan-error-paths, plan-ux in docs/reports/reviews/task-74/. #5 plan fold grounded: docs/reports/reviews/task-74/GROUNDER-PLAN.md and FOLD-CHECK.md. #6 red: red-L1.out, red-L2-L11.out, red-L4-planted.out (docs/reports/reviews/task-74/); green: commit 1 5f90d6a1c hook (1 passed) and commit 2 e02814617 hook (786 passed, 0 failed); STATION PASS e02814617. #7 output review records a55fb7201 (docs/reports/lanes/2026-11-30/BL-MB74/: in/out-code-review-p1, FINDINGS.md, GROUNDER.md, TRIAGE.md, STATION.pass). #8 MF-104 row in .cursor/MCFRONTEND-QUEUE.md in commit 0 42e543fcf, before any code. DoD #6 left unchecked: the MF-104 queue row text was not moved in the work commits (orchestrator instruction 2026-12-01: no queue text change after the review).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1/1.1
- ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L23 sha256=d00645a28c44
- ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md#L39 sha256=e9449157a14b
- ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1 sha256=f820d870862f
- docs/reports/reviews/task-74/GROUNDER-PLAN.md
- docs/reports/reviews/task-74/TRIAGE-PLAN.md
- docs/reports/reviews/task-74/seat-integration-1.md
- docs/reports/reviews/task-74/seat-reality-check-1.md
- docs/reports/reviews/task-74/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md
- docs/reports/lanes/2026-11-30/BL-MB74/REPORT.md
- docs/reports/lanes/2026-11-30/BL-MB74/GROUNDER.md
- docs/reports/lanes/2026-11-30/BL-MB74/TRIAGE.md

## Documents
- backlog/docs/increments/doc-4 - Increment-1-requirements.md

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
- RR-0444 fold the McFixReborn findings — "Now we need to fold the findings (1) Valid Compliance finds (2) The reality-check and integration - a) resolve the one gap case b) This was my mistake - we need this built either - maybe call it a subscription upgrade with more report room (this was a gap)." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2290)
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
- RR-0164 Answer ONE-4
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13 — "ONE-13 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738)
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

### backlog/docs/increments/doc-4 - Increment-1-requirements.md lines 1-113 of 121 (cut at 12 KB)
~~~
---
id: doc-4
title: Increment 1 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The report page parts are built once and shared by every scenario: the REPORT core, the web v21 page (ReportPage, Daylight keys), the mobile binding and host, the summary, the See-details sheets, the lot-view drawing component, the picture and image selection, the ad slot, What we checked, Add lot size, the admin preview and the Daylight tokens. The two detached cards o1 and o2 bind the size, storeys, footprint and homes fields; every cost, CoA, neighbour, setback, coverage, FSI, height and wall-height part renders ruled pending text because no field is declared or served. The customer producer returns null for every lot until MB-44, so everything renders on goldens and the admin preview only. Not built: the gallery, the side view, summary photos, the units switch, the heart, share, the extra lot rows.
counts: {"BUILT":29,"BUILT-NO-DATA":38,"NOT BUILT":11}

- F-REPORT-CORE REPORT core: buildTree/assertTree/viewOf, buildPage/assertPage/pageViewOf, declaration and layout table: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-WEB ReportPage (web v21 report page, Daylight keys) + ReportPageToggles client island: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-MOBILE Mobile REPORT binding + host: reportProps, ReportPageHost (bottom sheet), lot route mount: ON ORIGIN (origin/wf1/mb-rulings); the customer producer answers null for every lot (miss text) until MB-44
- F-REPORT-TREE ReportView (admin and pdf tree renderer: field list, Picture figure, ad Slot, What we checked): ON ORIGIN (origin/wf1/mb-rulings)
- F-SUMMARY Options-at-a-glance summary (FE-41): heading + one linked item per option (label, title, Max build, value, unit): ON ORIGIN (origin/wf1/mb-rulings)
- F-LOTVIEW Lot view panel "From above" (drawing part, server-built 0..1000 frame) + eligibility rule + one-lot reader: PARTLY: drawing component, rule and reader are ON ORIGIN; the reader is not wired into any response and the table parcel_lot_view is the pipeline task MB-109 (absent)
- F-DETAILS-SHEET See details as a sheet with its own address (FE-43): Detail dialog, PanelLink, Back; layout key details_view: ON ORIGIN (origin/wf1/mb-rulings)
- F-IMAGES Report image selection and the option picture (one image per option; no gallery): PARTLY: selection logic and figure are ON ORIGIN; "Not wired yet" (the server read of media sets is deferred, default images only); no image asset is drawn
- F-ADSLOT Ad slot (R-17 disclosure, R-34 outside the card): root slots[], ad section, per-scenario slot key: PARTLY: slot and flat-roof section built; no live offers served; no houseplex slot
- F-CHECKED What we checked (loading state): checked tree, paced lines, Skip, ready line: PARTLY: web and admin renderer built; the mobile binding maps lifecycle loading to its approved text only (no checked lines in ReportBinding)
- F-LOTSIZE Add lot size: box C1, after-entry line C2, sheet H0 (width + depth, ft/m), POST /api/parcels/lot-size, FORM descriptors: ON ORIGIN, entry switch OFF (queue Status BUILT: the 324 DB job and the push are the next steps)
- F-PREVIEW Admin report preview (/admin/report-preview) + internal preview producer (stored rows -> v21 page payload): ON ORIGIN (origin/wf1/mb-rulings) (admin only)
- F-DAYLIGHT Daylight B tokens: named report-* keys on web (globals.css) and mobile (tailwind.config.js) + contrast test: ON ORIGIN (origin/wf1/mb-rulings)
- F-LOOKUP Lookup route page hand-off: /api/parcels/lookup returns parcel payload + `page` view + meter; web report route: PARTLY: route, whitelist and meter ON ORIGIN; page = null for every customer lot; web report route answers not found while MAXBLD_WEB_LIVE is false

## Scenario
Detached house (Option 1 pitched roof, Option 2 flat roof)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 1.3 GAP.11 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.11 | Footprint (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.12 | Lot coverage (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.13 | Floor space index (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.14 | Front setback (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.15 | Rear setback (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.16 | Side setbacks (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.17 | Building depth (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.18 | Main wall height (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.19 | Homes (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| B13 | How? panel | details | text |  | BUILT-NO-DATA |
| B14 | "Did the neighbours build bigger?" question | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 | BUILT-NO-DATA |
| B15 | MOST RECENT row and the project mini cards | main | NOT-BOUND | 1.3 GAP.7 | BUILT-NO-DATA |
| B16 | Option 2 neighbours pointer | main | text |  | BUILT-NO-DATA |
| R+18 | From above fallback line when the lot cannot be drawn (irregular shape, unclear edges, setbacks not evaluated) | main | ruled after the brief | MF-83 | BUILT |
| A0 | Page frame (page, every scenario) | main | text |  | BUILT |
| A1 | Page title (page, every scenario) | main | text |  | BUILT |
| A2 | Address (page, every scenario) | main | NOT-BOUND | 1.3 | BUILT-NO-DATA |
| C1 | Lot-size box (after the first visible option) (page, every scenario) | main | not traced | MF-19 | BUILT |
| C2 | After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 | BUILT |
| D1 | Ad after the flat-roof card (page, every scenario) | main | not traced | MF-61 MF-20 | BUILT-NO-DATA |
| D2 | Ad after the houseplex card (page, every scenario) | main | not traced | MF-61 | NOT BUILT |
| E1 | Coming soon (page, every scenario) | main | text |  | BUILT-NO-DATA |
| F1 | About this lot (heading) (page, every scenario) | main | text |  | BUILT |
| F2 | Lot size (page, every scenario) | main | AVAILABLE | 1.3 1.1 | BUILT |
| F3 | Frontage × depth (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F4 | Zone (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F5 | Heritage (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F6 | Ravine protection area (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F7 | Corner lot (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F8 | Backs onto a laneway (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| G1 | Not-legal-advice line (page, every scenario) | main | text |  | BUILT |
| G2 | Footer: sources and data date (page, every scenario) | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| G3 | Footer: by-laws change line (page, every scenario) | main | text |  | BUILT |
| G4 | Footer: copyright (page, every scenario) | main | text |  | BUILT-NO-DATA |
| H0 | Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 | BUILT |
| R+3 | Units switch (sq ft / m2 and ft / m), default imperial (page, every scenario) | main | ruled after the brief | MF-83 | NOT BUILT |
| R+4 | See details opens as its own sheet with its own address; Back closes (page, every scenario) | details | ruled after the brief | MF-83 | BUILT |
| R+5 | Processing screen before the report (thinking page) (page, every scenario) | main | ruled after the brief | MF-62 1.3 | BUILT |
| R+6 | Page states: loading, error, not found, rate limited, miss (page, every scenario) | main | ruled after the brief | MF-12 MF-14 MF-74 | BUILT |
| R+7 | Status word for a number with no row: "Not yet evaluated" (page, every scenario) | main | ruled after the brief | CO.3 | BUILT |
| R+8 | Lot rows under About this lot: through lot, irregular, sixplex area, holding zone, exception, zoning ambiguous (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+9 | Lot rows: abuts a major street; neighbourhood details (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+11 | Heart on the option picture (favourite option) (page, every scenario) | main | ruled after the brief | MF-55 LS.4 | NOT BUILT |
| R+12 | Share link button (page, every scenario) | main | ruled after the brief | MF-56 | NOT BUILT |
| R+13 | FSI cap line in See details (options with headline below the by-law shape) (page, every scenario) | details | ruled after the brief | MB-88 MF-83 | NOT BUILT |
| R+14 | See details opens with the settings note (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+15 | Heritage, ravine, corner and confidence parts and the not-evaluated reason in See details (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+16 | Gallery model slide carries no dimension labels (page, every scenario) | main | ruled after the brief |  | NOT BUILT |
| R+17 | App chrome: bottom tab bar (Lookup, Tracked Lots, Account) and Save / Track this lot (page, every scenario) | main | ruled after the brief | LS.3 LS.4 MF-49 | BUILT-NO-DATA |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
~~~
(read the rest at backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0444 fold the McFixReborn findings (names RR-0444) — "Now we need to fold the findings (1) Valid Compliance finds (2) The reality-check and integration - a) resolve the one gap case b) This was my mistake - we need this built either - maybe call it a subscription upgrade with more report room (this was a gap)." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2290)
- RR-0167 Answer ONE-13 (names 1.1, RR-0167) — "ONE-13 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738)

## Prior reviews and lane reports
### task-74 (this task)
- docs/reports/reviews/task-74/FINDINGS-PLAN.md
- docs/reports/reviews/task-74/FOLD-CHECK.md
- docs/reports/reviews/task-74/GROUNDER-PLAN.md
- docs/reports/reviews/task-74/QUESTIONS-RULED.md
- docs/reports/reviews/task-74/TRIAGE-PLAN.md
- docs/reports/reviews/task-74/seat-integration-1.md
- docs/reports/reviews/task-74/seat-reality-check-1.md
- docs/reports/reviews/task-74/seat-regression-1.md
- docs/reports/lanes/2026-11-30/BL-MB74/REPORT.md (lane report naming task-74)
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
