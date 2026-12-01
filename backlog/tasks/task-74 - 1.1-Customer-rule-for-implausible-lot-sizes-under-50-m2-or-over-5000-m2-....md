---
id: TASK-74
title: 1.1 Customer rule for implausible lot sizes (under 50 m2 or over 5,000 m2):...
status: BUILT
assignee:
  - '@lane-BL-MB74'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-01T13:02:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:1.1
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:DN
milestone: m-3
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/1.1
  - >-
    ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L23
    sha256=d00645a28c44
  - >-
    ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md#L39
    sha256=e9449157a14b
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
  - docs/reports/reviews/task-74/GROUNDER-PLAN.md
  - docs/reports/reviews/task-74/TRIAGE-PLAN.md
  - docs/reports/reviews/task-74/seat-integration-1.md
  - docs/reports/reviews/task-74/seat-reality-check-1.md
  - docs/reports/reviews/task-74/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-11-30/BL-MB74/REPORT.md
  - docs/reports/lanes/2026-11-30/BL-MB74/GROUNDER.md
  - docs/reports/lanes/2026-11-30/BL-MB74/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4001
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-74-v1, task-74 (1.1 Customer rule for implausible lot sizes). Read-only; nothing written in any repo. Commands run: greps, git log/show/diff reads, node one-liners reading JSON, and the rule-list resolver (read-only). No database, no test run.

## 1. Tip and what the card does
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

## 2. Premises (file:line)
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

## 3. Commits in order (tests red first, real hooks)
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

## 4. Proof by pictures (before the operator looks)
- Built side: the web report and phone view are server-built JSON (pageViewOf); L7 is the proof that both carry the sentence and no lot number. No screenshot tool is added (none needed; the goldens are trees, Spec 126 11a.7 "a screenshot is never a golden").
- If the operator wants to see it: the admin preview page (src/app/admin/report-preview/page.tsx) on the test stack with one out-of-window lot id, captured by hand; nothing added to the repo.

## 5. Readers and pins of what moves (RR-0570)
ON: the new test file; P; seed-report-v2.mjs and PR; the 105 goldens (fingerprint only); Spec 126 11a.3; the queue file; the task file.
OFF, run and must stay green unedited: admin-report-preview-live.logic.test.ts (:382-399, :461-464, B1, B2, G25, INV), engine-inputs-bind.logic.test.ts, mcfront-proof.infra.test.ts (the fe.15 canaries a-f, a standing test that runs on every push), report-projection-settings.logic.test.ts, consumer-parcel-lookup.infra.test.ts ST3, control-panel.logic.test.ts, report-golden-parity.logic.test.ts, the customer read and record tests (report-compute, report-record, report-page), the lookup route and its meter pin (route.ts:125, parcels-lookup-page.logic.test.ts:176), consumer-parcel-lookup-legacy-hide.logic.test.ts, what-we-checked and its test, the phone tests (no phone file moves).
OFF by scope: scripts/seeds/logic_variables.json and docs/reference/logic-variables-registry.md (question 4, B), scripts/lib/maxbld-scenario-status.js and the Layer 3 step (question 5, dropped). The search card in consumer-lookup.ts was already right; only its lookup areas lines change (default iv), and what-we-checked.ts changes by one line (default iii).

## 6. Files line
Overlap check (each of my 45 paths, the 43 first cut plus the two of round 1, against the three Files lines, folder entries matched as prefixes, computed):
- task-479: shares only .cursor/MCFRONTEND-QUEUE.md.
- task-480: shares only .cursor/MCFRONTEND-QUEUE.md. The two paths of round 1 (consumer-lookup.ts, what-we-checked.ts) are on none of the three Files lines; task-480 reads what-we-checked.ts:105-129 for its loading screen redraw but does not edit it, and the one-line window test at :120 does not touch what it redraws, so no order is needed between them. Its fixtures are src/tests/fixtures/report-page/props/ and mobile_parcel_search/semi folders; none of mine (the 32 report-page files are top level, listed by name).
- task-474: shares .cursor/MCFRONTEND-QUEUE.md; docs/specs/02-web-admin/126_maxbld_surface_standard.md (its branch hunks are at :1000, :1017, :1086; mine is one dated note in 11a.3 near :810, disjoint); src/tests/fixtures/surfaces/report/ (inside its folder entry src/tests/fixtures/surfaces/; its branch changes no report golden, only web_landing goldens); scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (inside its folder entry; its branch rewrites 112 lines of that file but not the report-presentation fingerprint line).
Order: commit 0 and commit 2's code and test may be built now in the lane's worktree; build commit 1's registry line first there, so L2 is red on the missing rule and not on a missing registry key. Commits 1 and 2 land after task-474 folds to wf2/board (task-474 changes scripts/surfaces/report-page-capture.ts, the tool commit 1 runs, and web_landing.sample.json, so a restamp run before the fold would use the old tool and conflict on the sample); commit 1 runs the two capture tools on that tip (never a hand edit, never a merge of fingerprint lines), so the restamp sees card 9's final sample. The queue file is append-only by ordering, as for the other three cards.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json, docs/reports/panels/MF-104.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-74 - 1.1-Customer-rule-for-implausible-lot-sizes-under-50-m2-or-over-5000-m2-....md, src/tests/report-lot-size-rule.logic.test.ts, src/lib/report-projection/project.ts, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/lib/parcels/consumer-lookup.ts, src/lib/parcels/what-we-checked.ts

## 7. Database step
None. No migration (premise 4: the window is a pinned seed read by the code; the seed loader is insert-only, migrate.js:322). No re-run: the rule is applied at read time by the projection, and no record stamp moves (settings-sha.ts hashes the step config only). Nothing to rehearse on the test stack; nothing waits for a dev GO. Question 5 B is the only answer that would add a database job.

## 8. Open questions for the operator
1. Which reason wins when a lot is out of window AND has no stored rows, or is gated. A (recommended): the lot-size reason, always; it is a fact of the lot that no later engine run fixes, and the ruling says "one closed reason". Cost: none beyond L5. B: the engine or gate reason first, lot size only on lots with rows. Cost: the same lot's reason changes when its rows arrive; one more test case.
2. The sentence words (not ruled; the ruling fixes only "Not yet evaluated"). A (recommended): "Not yet evaluated: the recorded size of this lot is outside the range we can check." B: "Not yet evaluated" alone, the same words as not_in_engine_population (the reason stays distinct in the admin lineage). Cost: one line either way; no digits in either (fe.05).
3. The loading screen line "Lot: <area>" (what-we-checked.ts:119-120) still shows an out-of-window area before the report opens. A (recommended, minimum): leave it; the ruling names the report page and the search card already says "Not available" (RR-0444 2c). B: hide it with the same window. Cost of B: what-we-checked.ts and its test join the Files line, about an hour; the loading_checked goldens may move by value (not checked).
4. The two seed descriptions still say "A lot outside the window sets the admin lineage flag lot_size_implausible" (logic_variables.json:8197, :8207), which becomes incomplete. A (recommended): restate them in ONE-13 a's words in commit 2. Cost: scripts/seeds/logic_variables.json (a protected path) and the generated docs/reference/logic-variables-registry.md (npm run logic-vars-docs) join the Files line; no database effect (the loader never overwrites). B: leave them; a plan lens will flag it as the task-372 lens did (o-compliance-doc16.txt:10).
5. "Stored": this plan decides the reason at every read from two stored facts (the lot's size and the pinned window), exactly as not_in_engine_population is decided; it is not written onto Layer 3 rows. SITTING.md:42 option (a), which he chose, puts the check in "the customer projection". A (recommended): as planned. B: a Layer 3 gate writes not_evaluated:lot_size_implausible into the rows (scripts/lib/maxbld-scenario-status.js, a layer23 protected path; two new step settings; a full Layer 3 re-run rehearsed on the test stack and then his typed GO on dev). Cost of B: about two more days and a database job.

Answers after plan review round 1 (they replace the recommended marks above; the questions stay as asked). RULED by the operator, RR-0612 (2026-11-30, MORNING-DECISIONS.md:3139-3142), his words verbatim: "1. a 2.a. y 2b. yes 3. yes 4. yes 5. yes 6. change to 8 house types". The questions as put to him, recorded beside his words: 2a "task-74: does "no number" include the lot's own size at the top of the report: yes = hidden too"; 2b "lot-size reason always wins over a more specific reason (recommended) : "yes"". So question 1 is ruled (A: the lot-size reason always wins, over a stored reason too, on gated, part-stored and no-row lots; L5), and the lot's own size is hidden too (lot.size and sheet.record; L3 stays). The reading that 2b yes is the recommended answer is the orchestrator's, not his words. CARRIED DEFAULTS, not rulings: these were stated to him as the defaults that apply unless he objects, and he did not object. (i) Options hidden today (not_permitted, not_applicable, not_buildable) stay hidden; the lot-size reason applies only to options that would otherwise show or are already not evaluated (L6); wherever this plan says every option, read that. (ii) The sentence is the bare words Not yet evaluated, as RR-0578 and the existing not_in_engine_population line (question 2 B; no added explanation). (iii) The loading screen Lot line is hidden for an out-of-window lot with the same window constant (question 3 B): one line in what-we-checked.ts with a test; that file is on none of the three other Files lines, so no order is needed. (iv) The lookup response withholds lot_size_sqm and lot_size_sqft when the lot is out of window: one line in consumer-lookup.ts with a test. (v) A lot with no recorded size stays as today (options shown, numbers sent). Question 4 is built as B: the seed descriptions stay (they say the admin lineage flag is set, which stays true) and the comment at P:87 is edited. Question 5 is answered by the option he chose (SITTING.md:42 option (a): the check is in the customer projection): A, and B is dropped.

## 9. Size
Two commits after commit 0. 2 code files (one line in the generator, about 15 lines in P), 1 generated registry, 105 goldens restamped by tool (fingerprint only), 1 new test file, 1 spec note, queue, prereg, panel, task file. Half a day to one day. No migration, no API route, no phone file.

## 10. UNVERIFIED
- The counts of affected lots (4,297 under, 1,923 over: P:87; 1,926 over: REGISTER.md:23). No database was read.
- That `report-schema.mjs --check` stays clean after the PR edit (task-411 also regenerated docs/reference/maxbld-report-v2-schema.md, but it changed a formats note, not status_text). If it reports drift, that file joins the Files line.
- That the two capture tools restamp only fingerprints here (the 105 count is the files carrying the PR fingerprint; content change 0 is expected, not run).
- That `pageViewOf` renders the panel reason on the mobile target for a not-evaluated option (L7 settles it).
- Metering, read now and not unverified: the meter keys on the legacy cost menu, not on the page. route.ts:125 sets meter not_evaluated when hasEvaluatedOption(body.parcel) is false, and the menu is null for every lot (consumer-lookup.ts:163), so no report is counted today, in window or out; this card changes none of it. Later-card question, no code here: when MB-94 or MB-44 puts scenario lines in the menu, should an out-of-window lot count against the monthly allowance? The operator's 1 b 2 a (2026-11-12) says a report whose sizes and costs read Not yet evaluated costs nothing, so likely no; the pin at parcels-lookup-page.logic.test.ts:176 names its owner.
- Owner-entered size: this rule reads parcels.lot_size_sqm only (P:287); the owner entry is read only as input_stamp (read-stored.ts:45-49), and its window (user_lot_size_min_sqm 46.45, user_lot_size_max_sqm 4645.15) differs from 50 and 5,000. The entry is off today. The card that turns it on must decide which size the rule reads; the one it.todo of L12 pins that, and this plan is not widened.
- MF-104 free at cut time; card 9's later rework could add files.
- No test was run.

### Critical Files for Implementation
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-18 (M-246, prior text kept; RR-0167 · task-74 · Backlog; operator, verbatim: "ONE-13 a")

2026-11-30 taken on the board at lane launch (lane BL-MB74, worktree /Users/brettpreston_macmini/Buildo-wt-mb74, branch wf2/mb74), RR-0240

Dated note 2026-11-30 (M-246, prior text kept; MF-104 · McFrontend queue · lane BL-MB74, task-74, commit 0 of PLAN-74-v1 section 3). The rulings this card rests on, verbatim: RR-0607 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3119) "yes to task 94 and 74"; ONE-13 a (RR-0167, backlog/decisions/decision-37, MORNING-DECISIONS.md:738) "ONE-13 a", the option he chose at ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md:42 "(a) Outside the bounds the customer page shows the not-evaluated state with one closed reason text and no number; the same constant (project.ts:75) is read by the customer projection."; RR-0612 (MORNING-DECISIONS.md:3140) "1. a 2.a. y 2b. yes 3. yes 4. yes 5. yes 6. change to 8 house types": 2a, the lot's own size is hidden too (lot.size and sheet.record); 2b, the lot-size reason always wins over any stored reason (the reading that yes is the recommended answer is the orchestrator's, not his words). Carried defaults (stated to him, not objected to, not rulings): (i) options hidden today stay hidden; (ii) the sentence is the bare words Not yet evaluated; (iii) the loading-screen Lot line is hidden for an out-of-window lot; (iv) the lookup response withholds lot_size_sqm and lot_size_sqft for an out-of-window lot; (v) a lot with no recorded size stays as today: its options show and its numbers are sent. Answers to plan section 8: question 1 A (RR-0612 2b); question 2 B (default ii); question 3 B (default iii); question 4 B (the seed descriptions stay; the comment at project.ts:87 is edited); question 5 A (SITTING.md:42 option (a), the check is in the customer projection; B dropped). Commit 0 adds the MF-104 row (.cursor/MCFRONTEND-QUEUE.md; Next free id MF-105 by dated note; ids claimed ~/Buildo-scratch/ids/MF-104 and round-219), scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json (round 219; no by-law move; report moves in expected_other_moves) and docs/reports/panels/MF-104.json. Spec 126 section 11b.3 (126:969) and 11b.7 row A4 (126:1060) were read (fe.53): no row there constrains the rule; Spec 126:63 (not_evaluated always shown; closed status list) and the 11a.3 note at 126:809 are the constraints. Order (plan section 6): commits 1 and 2 land after task-474 (card 9) folds to wf2/board.

2026-11-30 (lane BL-MB74, build): commit 1 red attempt, L1 alone in src/tests/report-lot-size-rule.logic.test.ts with the task file staged; the pre-commit related run refuses it (no status_text line for not_evaluated:lot_size_implausible on the tip). Red output kept at docs/reports/reviews/task-74/red-L1.out.

2026-11-30 (lane BL-MB74, build): commit 2 red attempt, L1-L12 in src/tests/report-lot-size-rule.logic.test.ts with the task file staged, the commit 1 registry line built first in the worktree (seed-report-v2.mjs --write, --check clean; report-schema.mjs --check clean) so L2 is red on the missing rule; the pre-commit related run refuses it. Red output kept at docs/reports/reviews/task-74/red-L2-L11.out.

2026-12-01 (lane BL-MB74, build): commit 1 on the post-task-474 tip (wf2/mb74 fcf27465a = merge of wf2/board 1c2a4b20c). seed-report-v2.mjs --check and report-schema.mjs --check clean on that tip (RS-0..RS-11 PASS). Commit 1 lands L1 alone in src/tests/report-lot-size-rule.logic.test.ts (red: docs/reports/reviews/task-74/red-L1.out), the status_text line not_evaluated:lot_size_implausible = Not yet evaluated in seed-report-v2.mjs, report-presentation.json regenerated by --write (1 line), and the 105 goldens restamped by report-capture.ts (72) then report-page-capture.ts (32 page goldens and web_landing.sample.json), fingerprint only; byte proof docs/reports/reviews/task-74/restamp-fingerprint-only.txt: other changes: 0 (props files changed: 0). Green: the landed commit's hook tail.

2026-12-01 (lane BL-MB74, build): commit 2, the rule. L2-L12 added to src/tests/report-lot-size-rule.logic.test.ts (red: docs/reports/reviews/task-74/red-L2-L11.out, the registry line on disk and no rule, 36 failed at designed assertions; L4 guard red by a planted <= at the minimum, docs/reports/reviews/task-74/red-L4-planted.out). Code: src/lib/report-projection/project.ts exports LOT_SIZE_IMPLAUSIBLE and tests the window once per lot (gated, then hidden, then the lot-size reason on the options left; the reason wins over every other; lot.size and sheet.record not sent; the lineage flag reuses the value); src/lib/parcels/consumer-lookup.ts withholds lot_size_sqm and lot_size_sqft outside the window (default iv); src/lib/parcels/what-we-checked.ts sends no area line outside the window (default iii). Spec 126 11a.3 dated note 2026-11-30. npm run typecheck and eslint clean. Green: the landed commit's hook tail (related run of the staged files).

2026-12-01 (lane BL-MB74, build): Files line gains src/tests/report-checked-producer.logic.test.ts (by the backlog CLI, description Files line). Commit 2's first attempt was refused by the pre-commit related run: N-2 at report-checked-producer.logic.test.ts:214 (task-267) expected a 0.6 m2 lot to show the area line "6 sq ft · 1 m²"; default iii hides it outside the window. The orchestrator decision of 2026-12-01 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3319, not a ruling; pre-approved-decision criteria) rules the pin stale under RR-0612 item 2a (MORNING-DECISIONS.md:3140, the lot's own size is hidden outside the 50 to 5,000 m2 window). Test-only edit of N-2: 0.4 m2 still has no area line; 0.6 m2 now has no area line; the LOT fixture size 246.40 m2 keeps the sq-ft-first format "2,652 sq ft · 246 m²" that the task-267 comment protects. No code change.

2026-12-01 (lane BL-MB74, close): AC evidence. #1 prereg-MF-104-1.json committed alone in commit 0 42e543fcf. #2 L1-L12 are in PLAN-74-v1 section 3 and the plan was reviewed at plan altitude (docs/reports/reviews/task-74/plan-*.txt, GROUNDER-PLAN.md, TRIAGE-PLAN.md). #3 the brief's Write scope section (~/Buildo-scratch/lanes-20261130/BL-MB74/BRIEF.md). #4 plan lens set: plan-compliance-{inc-1,ms-1,plan-protocol,surface-136}, plan-engineering-eng-all, plan-error-paths, plan-ux in docs/reports/reviews/task-74/. #5 plan fold grounded: docs/reports/reviews/task-74/GROUNDER-PLAN.md and FOLD-CHECK.md. #6 red: red-L1.out, red-L2-L11.out, red-L4-planted.out (docs/reports/reviews/task-74/); green: commit 1 5f90d6a1c hook (1 passed) and commit 2 e02814617 hook (786 passed, 0 failed); STATION PASS e02814617. #7 output review records a55fb7201 (docs/reports/lanes/2026-11-30/BL-MB74/: in/out-code-review-p1, FINDINGS.md, GROUNDER.md, TRIAGE.md, STATION.pass). #8 MF-104 row in .cursor/MCFRONTEND-QUEUE.md in commit 0 42e543fcf, before any code. DoD #6 left unchecked: the MF-104 queue row text was not moved in the work commits (orchestrator instruction 2026-12-01: no queue text change after the review).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-74 (MF-104) BUILT. Lots whose stored size is under 50 m2 or over 5,000 m2 show every shown option as Not yet evaluated with the one closed reason lot_size_implausible and no number, the lot's own size included (ONE-13 a; RR-0612 2a, 2b; defaults i-v). Commits on wf2/mb74: 42e543fcf commit 0 (queue row, prereg, panel; GATE OK, POLICY CHECKS OK); 5f90d6a1c commit 1 (L1, registry line, 105 goldens restamped fingerprint only, byte proof other changes: 0; related run 1 passed, GATE OK, POLICY CHECKS OK); e02814617 commit 2 (the rule in project.ts, consumer-lookup.ts, what-we-checked.ts, Spec 126 11a.3 note, L2-L12, the stale N-2 pin updated under RR-0612 2a by the orchestrator decision MORNING-DECISIONS.md:3319; related run 786 passed, 0 failed, GATE OK, POLICY CHECKS OK); STATION PASS e02814617 (pass e02814617356fcd090bdfcc652a21d2c6201f0c0.pass); a55fb7201 round 1 output review records. Round 1 (code-review lens on e02814617, VERDICT PASS, 4 findings): 2 rejected, 1 LOW and 1 NIT piled. Round 2 (whole range at a55fb7201, because a55fb7201 moved the task file inside the reviewed range; VERDICT PASS, 2 findings): grounder Slate-Check-R2 rejected both; no code changed after the station pass.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-74/GROUNDER-OUT-r1.md; triage docs/reports/reviews/task-74/TRIAGE-OUT-r1.md
<!-- SECTION:FINAL_SUMMARY:END -->
