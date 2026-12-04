---
id: TASK-489
title: report shell follow-ups (task-484 round 2)
status: LATER
assignee: []
created_date: '2026-12-02T14:38:00Z'
updated_date: '2026-12-04T12:22:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-484
type: fix
ordinal: 183210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: two things on the report page.

(1) The heart's web press can clear a favourite. The web mount's heart action maps the form's empty favourite to null before PATCH /api/parcels/tracked (the body is favourite min(1) nullable, strict), through a tested helper, and the ReportHeart comment says so (task-484 review round 2, out-code-review-p6#1).

(2) task-128's eight About this lot rows. Through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous and abuts a major street read from their parcels columns; abuts a major street reads parcels.on_policy_road as Yes or No (RR-0742 item 1). Neighbourhood shows the ruled Not yet available text (page-text.json pending.available; RR-0661 A2; RR-0742 item 2). The exception number is shown with the int rule while plan Q3 is open.

type: fix

Rulings:
- RR-0738 (2026-12-03, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3824), operator, verbatim: "yes to both" (Q-B: the eight rows are kept and built on task-489; Q-C: the heart fix is built now as a tested helper).
- RR-0742 (2026-12-03, same file :3845), operator, verbatim: "1 y 2no 3 ?" (1: abuts a major street shows the stored value, parcels.on_policy_road; 2: the neighbourhood name is not brought in on this card; 3: not answered, to be explained).
- Also RR-0661 A2, RR-0646, RR-0652, RR-0662.
- Rule: Spec 136 fe.63 (docs/specs/02-web-admin/136_mcfrontend_handbook.md:220), "or null to clear"; fe.06; fe.18; fe.34.

Files: backlog/tasks/task-489 - report-shell-follow-ups-task-484-round-2.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-2.json, docs/reports/panels/MF-106.json, src/components/report/ReportPage.tsx, src/app/api/parcels/tracked/types.ts, src/tests/surfaces/report-favourite.logic.test.ts, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/lib/report-projection/read-stored.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/factories.ts, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-honest-k2b.logic.test.ts, src/tests/surfaces/engine-inputs-bind.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts

Generators (the plan, section 6):
- seed-report-v2.mjs: decl, presentation
- report-schema.mjs: docs/reference schema and sample
- report-fields.mjs: field inventory
- src-sql-ledger.mjs: ledger
- gates/consumer-registry.mjs: consumer registry
- npm run target-files: Spec 55 block
- report-capture.ts: report goldens
- report-page-capture.ts: page goldens, props, landing sample
- the props `props` member is set by hand, once, last

Not in scope:
- the live web mount (task-287);
- favourite-first ordering;
- the corner-lot lineage read;
- the laneway row;
- the neighbourhood name source (a later card that needs the operator's word, RR-0742 item 2);
- a plain-number exception rule (only if Q3 is answered that way);
- a stale-layer-safe read of on_policy_road;
- the task-484 round-2 wontfix NITs;
- task-497's LOW findings.

Queue row: MF-106 (the orchestrator writes the dated note on the board at launch). Prereg: prereg-MF-106-2, round 239 (the lane claims it). No DB step.

Size: about 140,000 characters calibrated (about 85,000 raw), so two review parts at 80,000. Stop at 160,000; over it, the eight rows become a successor card at the commit 1 / commit 2 boundary, put to the operator.

Depends on: task-484 (folded 09b43367a).
<!-- SECTION:DESCRIPTION:END -->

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
# PLAN-489-v2: task-489, report shell follow-ups (task-484 round 2) and task-128's eight About this lot rows

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head: 239ca590e (wf2/board); every cite re-read at this head. The only commits since v1's head 7d3836d13 are records commits, and they change only two backlog card files. Lane: mcreport489. Queue row: MF-106. Type: fix. Domain: Cross-Domain (report page table and component, tracked route types, the parcels read).

## 0. Rulings and scope
- **RR-0738** (2026-12-03, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3824). Operator, verbatim: "yes to both".
  - Ruled: "Q-B yes, the eight extra About this lot rows (through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous, abuts a major street, neighbourhood) are kept and built on task-489. Q-C yes, the heart fix is built now as a tested helper."
  - The question he answered (~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md:466) said "abuts a major street shows NYA because it has no column".
- **RR-0742** (2026-12-03, MD:3845). Operator, verbatim: "1 y 2no 3 ?".
  - Ruled: "1 yes, the abuts a major street row shows the stored value (parcels.on_policy_road). 2 no, the neighbourhood name is not brought in on this card; the row reads Not yet available. 3 not answered: he asks what it means; to be explained."
  - It answers v1's Q1 (yes) and Q2 (no). Q3 stays open (section 9).
- **Card scope:** out-code-review-p6#1 (~/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/GROUNDER.md:36). The MB-44 web mount passes a heart action that maps the form's empty favourite to null before PATCH /api/parcels/tracked, with a test, and the ReportHeart comment says so. Plus task-128's eight rows (RR-0738), with F15 bound (RR-0742 item 1).
- **Rows source:** the operator's rulings of 2026-11-10 (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:674, :678). Line :678 reads "Added to the lot details: abuts a major street (parcels.on_policy_road, migrations 165/277) and neighbourhood details". v1 cited this as :680; the correct line at this head is :678.
- **Other rulings used:**
  - RR-0646 (the report matches existing database fields);
  - RR-0661 A2 (Not yet available for a value with no field; MD:3375);
  - RR-0652 and RR-0662 (the heart; MD:3335, :3382).
- **Corrections to OPT-LANE-REPORT.md CARD 2 at this head:**
  - The form's empty value is at src/components/report/ReportPage.tsx:31. The comment is at :10-13 and the ReportHeart type at :21.
  - The strict body is src/app/api/parcels/tracked/types.ts:20-22 (favourite min(1) nullable).
  - The mount still throws at src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx:20-21; task-287 is WAITS.
  - parcels.on_policy_road EXISTS: src/lib/db/generated/schema.ts:932, a nullable boolean with no default (migrations/165_parcels_zoning_columns.sql:63; migrations/277_enrich_parcels_major_street_variables.sql:23).
  - The neighbourhood name is NOT a parcels column: parcels.neighbourhood_id is at :1004; the name is neighbourhoods.name at :1137.
  - task-484 is folded (09b43367a).
- **Lane branches:** no running wf2/mc* lane changes a cited file.
  - wf2/mcapp269 holds 3 commits not on the board. They are 2026-11-28 review records of task-269, which is DONE and was folded at 92fab6e9d. It is not a running lane.
  - task-495 (card B, status LATER, plan on its card at this head) lists some of the same generated outputs on its Files line: report-v2.decl.json, maxbld-report-v2-schema.md, web_landing.sample.json and the src/tests/fixtures/report-page/ goldens. Whichever card folds second re-runs the generators of section 6 on top of the first.

## 1. Rules quoted first
- **fe.63** (docs/specs/02-web-admin/136_mcfrontend_handbook.md:220): "the page option section id from a closed server list, or null to clear".
- **fe.05** (:46): "no maths in the UI". The helper is outside the no-maths scan folders (src/tests/surfaces/report-no-maths.logic.test.ts:28) and does no arithmetic.
- **fe.06** (:49): honest display. A yes/no column that is NOT NULL DEFAULT false is read through its lineage column, as K2 does (src/lib/report-projection/read-stored.ts:29-32). on_policy_road is nullable with no default, so it is read bare.
- **fe.18** (:85): the closed binding sources (protected scripts/surfaces/_schema/binding-sources.json).
- **fe.34** (:133): one page-tree contract.
- **fe.46** (:169): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built". Rows reuse the existing Rows component (web src/components/report/ReportPage.tsx lot_facts :384) and groupRows (phone, mobile/src/components/surfaces/ReportBinding.tsx:357).
- **Spec 132:** attached through scripts/steps/_schema/** (rule-lists.json row step-pipeline). The src SQL ledger and target-files checks run at pre-commit (.husky/pre-commit:22-23).
- **Spec 137** section 7.6 (traps below) and :84 (status line). The orchestrator moves MF-106 (RR-0690 decision 4).

## 2. The rows (field table; parcels columns from src/lib/db/generated/schema.ts, table starts :884)
| Row (label, proposed) | Brief id | Source | Rule | Null or no-value text |
|---|---|---|---|---|
| Through lot | F9 | is_through_lot :952 (NOT NULL DEFAULT false), read as `CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_through_lot END` (:954; migration 174:19) | yes_no | the ruled dash |
| Irregular lot | F10 | is_irregular :906 (DEFAULT false, nullable; migration 022:6) | yes_no | the ruled dash |
| In the sixplex area | F11 | in_sixplex_area :1044 (NULL by design when unclassified, check :1057) | yes_no | the ruled dash |
| Holding zone | F12 | zoning_holding :911 | text | the ruled dash |
| Exception number | F13 | exception_number :926 | int (Q3 open) | the ruled dash |
| Zoning is ambiguous | F14 | zoning_is_ambiguous :941 | yes_no | the ruled dash |
| Abuts a major street | F15 | on_policy_road :932 (nullable, no default; migration 165:63), read bare, no CASE (RR-0742 item 1) | yes_no | the ruled dash |
| Neighbourhood | F16 | none on this card (the name is neighbourhoods.name :1137; RR-0742 item 2) | pending "available" | Not yet available |
- **When on_policy_road holds a value (trap 8):**
  - Writer: enrich_parcels pass 1. The membership arm is scripts/lib/compute/enrich-parcels.js:148; the name-plus-distance or corner/through-flank join is at :302-306.
  - It is NULL until pass 1 has run on the lot (the page then shows the dash). After pass 1 it is true or false.
  - When the major-street overlay layer is stale at run time, the pass writes false, not NULL (:316-317). That No cannot be told apart from a real No. It is listed under UNVERIFIED and is not changed here.
- **Not yet available text source:** scripts/surfaces/_schema/report-v2-seed/page-text.json:103 `"pending.available": "Not yet available"`, reached through report-page.json `pending_texts.available`. Ruled RR-0661 A2.
  - F16 uses the same part form as the laneway row F8 (`{"role":"row.value","brief":"F8","pending":"available","why":...}`, report-page.json:2595-2599).
  - F16's `why` names RR-0738 and RR-0742 item 2.
- **F15 part:** the K2 field-part form of F7 (report-page.json:2585-2590): `field` on_policy_road, `rule` yes_no, `key` lot.major_street.value.
- **The ruled dash:** src/lib/report-projection/format.ts:69-72 (a refused value sends nothing; Spec 78 section 6.6 rule 5). yes_no is at :79.
- **Labels:** new page texts lot.through, lot.irregular, lot.sixplex, lot.holding, lot.exception, lot.ambiguous, lot.major_street, lot.neighbourhood.
  - Words are proposed from the operator's 2026-11-10 list (open-questions.md:674, :678) and are reviewed at plan review.
  - No digits, so the B2 digits lock stays green (src/tests/admin-report-preview-live.logic.test.ts:208-215; the scan floor at :253 is `>= 90`, so it does not move).
- **Brief ids F9 to F16:** new, beyond REPORT-LAYOUT-BRIEF-v4. They get a dated comment in the closed list (src/tests/surfaces/report-page.logic.test.ts:34-40), as task-484 did for A2.x and F3.x.
- **Layout:** appended after F8 in the lot section, in the existing list.
  - At 375 px the label sits left and the value right in the flex row; long labels wrap.
  - Tablet and wide use the same one column (RR-0661 Q6).

## 3. The heart fix (Q-C yes)
- **Comment:** ReportPage.tsx:10-13 is rewritten in place with the same 4 lines, so the line cites into the file do not move.
  - It says the mount's server action passes the form's favourite through favouriteBodyFromForm (src/app/api/parcels/tracked/types.ts). That helper maps the empty value posted on the hearted option to null before PATCH /api/parcels/tracked (strict body: an option id or null).
  - No quoted field or target literal goes in (src/tests/surfaces/report-page.ui.test.tsx:92-96).
- **Helper:** appended after types.ts:51 (the last line), so the cites :1, :4, :15, :19 and :38 elsewhere do not move:
  `export const favouriteBodyFromForm = (parcelId: string, value: unknown) => TrackedFavouriteBodySchema.safeParse({ parcel_id: parcelId, favourite: value === '' ? null : value });`
  - It has a one-line comment citing fe.63 and out-code-review-p6#1.
  - The parameter is `unknown`, not FormData. mobile/ names this file only in comments (mobile/src/hooks/useTrackedLots.ts:8, mobile/src/lib/trackedLots.ts:10).
  - knip treats src/app/** as entries (knip.json).

## 4. Tests first (red at the parent, then green)
- **T1**, src/tests/surfaces/report-favourite.logic.test.ts (b2): the o2 form posts favourite "" and every other form posts its own id.
  - It is green at the parent, because it pins ReportPage.tsx:31.
  - Red is shown by a planted copy kept in the lane folder and removed before the commit (task-484 round 2 precedent).
- **T2**, same file (e):
  - '' → { parcel_id, favourite: null };
  - 'o3' → 'o3';
  - null or missing refused;
  - a non-string refused;
  - TrackedFavouriteBodySchema refuses '' directly;
  - round trip from T1's markup.
  - Red at the parent: the import does not resolve.
- **T3**, src/tests/surfaces/report-shell-fields.logic.test.ts:
  - The lot field list at :101 gains the seven bound fields: is_through_lot, is_irregular, in_sixplex_area, zoning_holding, exception_number, zoning_is_ambiguous, on_policy_road.
  - F15 is a field part (on_policy_road, yes_no). F16 alone is pending "available" with a why that names RR-0742 item 2.
  - PARCEL_SQL carries the through-lot lineage CASE and the bare on_policy_road. A planted bare is_through_lot read is red.
  - Red at the parent: :101 lacks the seven fields.
- **T4**, src/tests/surfaces/report-honest-k2b.logic.test.ts:
  - The exact yes_no lot column list at :42 gains is_through_lot, is_irregular, in_sixplex_area, zoning_is_ambiguous and on_policy_road.
  - :44-51 gain the cases: on_policy_road true sends 'Yes'; null sends nothing; plus the null cases of the other four.
  - Red at the parent: :42 is exact.
- **T5**, src/tests/report-schema.logic.test.ts: the parcel.lot.* path and source list at :193, and the live list at :198-207 (task-484 commit 2 form), gain the seven fields. Red at the parent: :193 is exact. RS-2 and RS-3 PASS.
- **T6**, src/tests/surfaces/engine-inputs-bind.logic.test.ts:21: FACT_COLUMNS gains the seven columns plus centreline_dataset_version_when_enriched.
- **T7**, src/tests/surfaces/report-page.logic.test.ts: BRIEF_IDS gains F9 to F16 (dated comment); the lot section order.
- **T8**, src/tests/surfaces/report-page.ui.test.tsx: eight new rows are drawn in order. At 375 px each row is one flex line (label, value), with no new element kind.
- **T9**, src/tests/customer-report-read.logic.test.ts:158, :169: the stored values map gains the seven new value keys (lot.major_street.value among them) from a planted row; nulls send nothing.
- **T10**, report-favourite (a): stays green unedited (no new key holds favourite or uid).
- **Load lock (no edit):** read-stored.ts:38 throws "MB-93: page field source parcels:<column> is not in the static parcels read" while F15 is bound and PARCEL_SELECTED (:37) lacks on_policy_road. It is green once :37 gains the column.
- **Red attempts:**
  - T2 is staged alone with the card file for commit 1.
  - T3 to T9 are staged alone for commit 2.
  - Each refusal is saved as lane red.out (written once, last; a second write takes the next number).

## 5. Commits in order
- **Before commit 0:**
  - The lane claims round-239. It is free in ~/Buildo-scratch/ids at this head; round-236 is task-497's, and round-237, round-238 and round-loop1-89 are task-495's (card B).
  - The orchestrator writes this plan, the Description Files line on the card and the MF-106 note (section 10).
- **Commit 0 (records, alone, with the card file; .cursor/MCBYLAWS-QUEUE.md:109):** prereg-MF-106-2.json in the form of prereg-MF-108-2.json, with:
  - task MF-106, round 239, plan_ref PLAN-489-v2;
  - rules ["FE-05", "FE-06", "FE-18", "FE-34", "FE-63"] (all RULED; Spec 136 status lines);
  - expected_moves [] and the CoA totals copied from prereg-MF-106-1.json;
  - expected_other_moves: the heart mapping; eight About this lot rows (seven bound, among them abuts a major street per RR-0742 item 1; neighbourhood Not yet available per RR-0742 item 2); the generated surface files follow.
  - The gate reads the newest prereg-MF-106-k (scripts/analysis/mcbylaws/cite-arms.mjs:83-99, findFrontendPrereg).
- **Commit 1 (the heart):** comment, helper, T1, T2, and a 4-line task-489 note in docs/reports/panels/MF-106.json. No generated output moves.
- **Commit 2 (the rows), hand edits:**
  - seed-report-v2.mjs: seven lotSec fields, as task-484 commit 2 did (seed :473-489), source parcels:<column>. on_policy_road joins the K2 yes_no loop (:474).
  - report-page.json: the lot section F9 to F16 (F15 a field part, F16 pending).
  - page-text.json: eight labels.
  - read-stored.ts: PARCEL_SQL (:31) and PARCEL_SELECTED (:37), with the CASE for through lot and the bare on_policy_road.
  - mobile_parcel_detail.descriptor.json: the S-001 field_whitelist gains seven paths (RS-2), with the census mobile-product.json mirror.
  - factories.ts: StoredParcelRow (:854) gains the seven columns plus the lineage column, defaulting to null so the admin response-key pins (:411, :432) stay as they are.
  - T3 to T9.
- **Commit 2, then the generators (section 6).**
- **Trailers on commits 1 and 2:**
  - `Task: task-489`
  - `McFrontend-Task: MF-106`
  - `Operator-Ruling: RR-0738 (2026-12-03, MD:3824, "yes to both"), RR-0742 (2026-12-03, MD:3845, "1 y 2no 3 ?"), RR-0661 (MD:3375, "A2 yes"), RR-0662 (MD:3382, "1. reco approved")`
  - Messages name only the prereg FE ids (scripts/analysis/mcbylaws/cite-parse.mjs:31). They write no M-n, LC-n, R-XX, INV-n or BOOT-1 token and do not write MB-44.
  - Each draft is run through `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`.
- **Pre-commit checks:** typecheck, lint, the related unit tests, and the --check generators. The phone suite runs if phone files are staged (RR-0704 item 5); none are expected.
- **After commit 2:**
  - station;
  - the size stop (section 8);
  - output review in two parts at --max 80000 (task-497 precedent, MD:3771);
  - grounder;
  - commit 3: review records;
  - commit 4: the two-commit close;
  - fold as a merge commit with the board as first parent.

## 6. Generated outputs (commit 2), in order
1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write`: scripts/surfaces/_schema/report-v2.decl.json and scripts/surfaces/_schema/report-presentation.json (seven decl fields, eight labels). Then --check by hand.
2. `node scripts/analysis/report-schema.mjs --write`: docs/reference/maxbld-report-v2-schema.md and docs/reference/maxbld-report-v2.sample.json.
   - These are the two that task-484 commit 2 (ded8f47f9) moved.
   - If --check names .types.ts or .schema.json, they join by dated note. ded8f47f9 added decl fields without moving them.
3. `node scripts/analysis/report-fields.mjs --write`: docs/reference/maxbld-report-field-inventory.md and .json (pre-commit :35).
4. `node scripts/analysis/src-sql-ledger.mjs --write`: scripts/steps/_schema/src-sql-ledger.json (pre-commit :23).
5. `node scripts/analysis/gates/consumer-registry.mjs --write`: scripts/steps/_schema/consumer-registry.json (read-stored rows per parcels column, :6447 form, on_policy_road among them).
6. `npm run target-files`: the docs/specs/01-pipeline/55_source_parcels.md block (pre-commit :22).
7. `npx tsx scripts/surfaces/report-capture.ts`: the 72 report goldens in src/tests/fixtures/surfaces/report/ (fingerprint; decl and presentation are fingerprint inputs).
8. `npx tsx scripts/surfaces/report-page-capture.ts` writes:
   - the page goldens and response fixtures in src/tests/fixtures/report-page/;
   - the props views in src/tests/fixtures/report-page/props/;
   - the landing sample tree and fingerprint in scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json.

   Hand-set first (trap 5; the capture never changes fixtures, report-page-capture.ts:5):
   - each response_fixture `values` map gains the seven new value keys, lot.major_street.value among them;
   - the landing sample's row text fills: F9 to F15 take sample values (F15 a Yes or No, like F5 to F7 at web_landing.sample.json:5590-5603), and F16 follows the F8 pending-row precedent.
9. **Props `props` member:** no writer exists; capture carries it over (report-page-capture.ts:13-15). The lane sets it from reportProps(view) by the scratch run task-497 used, after proving the run reproduces the parent. Written once, last.
10. **Checks:**
    - `npx tsx scripts/surfaces/report-page-capture.ts --check`;
    - `node scripts/violations/generate-surface-registry.mjs --check` (pre-commit :38; if it drifts, docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md join by dated note);
    - `node scripts/analysis/rule-lists.mjs page --check` (unchanged: no Spec 135 or 136 edit).

## 7. Pins that move (each moves once, in commit 2; commit 1 moves none)
- report-shell-fields:101 (lot field list, +7).
- report-honest-k2b:42 (yes_no lot columns, +5) and :44-51 (cases).
- report-schema :193 and :198-207 (parcel.lot.* lists, +7).
- engine-inputs-bind:21 FACT_COLUMNS (+8).
- report-page.logic:34-40 BRIEF_IDS (+8).
- customer-report-read:158, :169 (+7 keys).
- The 72 report-golden, 32 page-golden and landing fingerprints.
- **Unchanged:**
  - surface-conformance ReportPage.tsx { C-2b 97, C-8 186 } (src/tests/surfaces/surface-conformance.logic.test.ts:50). There is no markup change; the C-2b/C-8 count is AST-based and ignores comments.
  - S-sbind strings (no phone content key).
  - RECORD_SHAPE_SHA (catalogue fields only, src/lib/report-projection/project.ts:205-211).
  - The B2 digits audit (no digits in the labels; floor :253 is >= 90).
  - Admin response keys :411 and :432 (factories default the new columns to null; if red, re-pinned with a dated comment).
  - The rule-set pin at admin-report-preview-live:134 (no new rule; int and yes_no are already bound).

## 8. Size (measured, calibrated)
- **Measured analogs at this head:**
  - task-484 commit 2 ded8f47f9 (5 fields declared): 19,853 characters non-exempt (card 4,379, report-schema test 3,399, decl 3,219, schema.md 2,861, seed 2,546).
  - task-484 commit 3 265e79167: read-stored 2,224, src-sql-ledger 752, Spec 55 2,478, engine-inputs-bind 1,431, landing 3,991, customer-report-read 3,577, report-shell-fields 9,485.
  - prereg-MF-108-2 5,743 bytes.
  - panel note 1,000 (4e4f73517).
  - task-497: about 400 characters per report-page.json part.
- **Raw estimate (Q1 yes folded in: one more decl field, column, list entry and key on each line it touches):**

| Item | Characters |
|---|---|
| prereg | 6,000 |
| card notes | 4,000 |
| panel | 1,000 |
| heart (comment, helper, T1, T2) | 8,000 |
| seed | 3,000 |
| decl | 4,550 |
| reference docs | 5,100 |
| descriptor and census | 2,150 |
| report-schema test | 3,650 |
| report-page.json (16 parts) | 6,400 |
| page-text | 1,300 |
| presentation | 1,500 |
| read-stored | 2,600 |
| ledger | 1,050 |
| consumer-registry | 1,900 |
| Spec 55 | 2,700 |
| engine-inputs-bind | 1,520 |
| report-shell-fields | 4,150 |
| k2b | 900 |
| customer-report-read | 2,650 |
| report-page.logic | 2,000 |
| ui | 1,500 |
| admin (if moved) | 2,000 |
| factories | 850 |
| landing | 4,000 |
| field inventory | 4,150 |
| hunk context | 6,000 |
| **Total** | **about 85,000** |

- **Calibrated** (tasks 491 and 497 ran about 65 percent over): about 140,000. Commit 1 is about 30,000; commit 2 is about 110,000.
- **Against the limits:** over the 80,000 part size and under the 160,000 two-part ceiling (RR-0690 decision 5; MD:3722). Review in two parts.
- **Hard stop:** after commit 2, run `node scripts/hooks/check-lane-close.mjs --review-diff task-489 | wc -c`. Over 160,000, the lane stops before review and hands back the number and the per-file split.
- **Where a cut would fall:** after commit 1.
  - The heart part stays on task-489 (about 30,000).
  - Commit 2, the eight rows, would become a successor card (RR-0693 form, as task-491 to task-497).
  - This plan decides nothing.

## 9. Open questions (yes or no; each default is built meanwhile)
- **Q1 (answered, RR-0742 item 1, "1 y"):** "Abuts a major street" binds parcels.on_policy_road with yes_no. Built as such through sections 2 to 8.
- **Q2 (answered, RR-0742 item 2, "2no"):** the neighbourhood row stays Not yet available; the name source is under Not built here.
- **Q3 (the one open question; RR-0742 item 3 reads "3 ?", "he asks what it means; to be explained").** Show the exception number with the int rule? The int rule puts a comma every three digits (src/lib/report-projection/format.ts:58-59, e.g. 1,234).
  - **Recommendation:** yes if no exception number is 1,000 or more. The orchestrator checks this by a read-only count; the lane runs no DB.
  - **Plain words for the operator:** "A by-law exception number such as 1234 would show as 1,234 on the report. Is that fine, or should it show as 1234?"
  - **Default built:** int.
  - **What a plain-number answer would add:**
    - One rule name in PAGE_RULES (format.ts:19), one case beside :58, and its pins in src/tests/admin-report-preview-live.logic.test.ts:110-127. The F13 rule word in report-page.json also changes.
    - format.ts joins the Files line. About 600 raw characters (about 1,000 calibrated), and the rule-set pin at :134 holds because F13 binds the new rule.

## 10. Queue row (MF-106, .cursor/MCFRONTEND-QUEUE.md:766; the orchestrator writes it on the board at launch)
"Dated note 2026-12-04 (M-246; MF-106 · task-489, lane mcreport489; RR-0738, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "yes to both"; RR-0742, same file, operator, verbatim: "1 y 2no 3 ?"): task-489 launches as one card: the heart's empty-favourite-to-null mapping with its test, and task-128's eight About this lot rows (seven read from their parcels columns, abuts a major street from parcels.on_policy_road per RR-0742 item 1; neighbourhood Not yet available per RR-0742 item 2; the exception number format, item 3, is open and built with the int rule meanwhile); prereg-MF-106-2 (round 239). Status RUNNING; next: the task-489 output review."
- A join note on MF-85 (About this lot): the eight rows land on task-489.
- The lane does not touch the queue file.

## 11. Not built here
- The live web mount (task-287).
- Favourite-first ordering (RR-0661 Q1).
- is_corner_lot's lineage CASE (task-484 fold 13; flagged, unchanged).
- Backs onto a laneway (F8 stays Not yet available, RR-0661 Q3).
- **The neighbourhood name source.** It would read neighbourhoods.name through parcels.neighbourhood_id, which needs a new binding source kind in the protected binding-sources.json (fe.18; a Spec 135 row with lock and red evidence, as FE-64 was).
  - The measured analog 8bfca734b is 107,195 characters, about +45,000 raw for this card.
  - It is a later card that needs the operator's word (RR-0742 item 2: "2 no, the neighbourhood name is not brought in on this card").
- A plain-number exception rule, only if Q3 is answered that way (section 9).
- A stale-overlay-safe read of on_policy_road (a stale major-street layer writes false; enrich-parcels.js:316-317).
- The nine task-484 round-2 wontfix NITs, including p6#5 at ReportPage.tsx:46: not named on the card, and it could move C-8.
- task-497's seven LOW findings (MF-113).
- The lot details behind a disclosure button (2026-11-10 ruling, open-questions.md:683; v1 cited :686): the frozen mock RR-0634 draws the list; not changed.

## Known traps
1: applies, section 7 (every count pin moves once, in commit 2; commit 1 moves none).
2: applies, section 6 (every generated output with its generator; all on the Description Files line; Q1 adds no new path).
3: applies, section 5 Trailers (messages name only the prereg FE ids; no M-n, LC-n, R-XX, INV-n, BOOT-1, and no MB-44).
4: applies, section 0 (every cite re-read at 239ca590e, open-questions lines corrected to :678 and :683; no running lane changes a cited file; wf2/mcapp269 is a DONE card; task-495's shared generated outputs noted).
5: applies, section 6 step 8 (eight new page rows, seven value keys: response fixtures, page goldens and landing fills move together; F15 fills a Yes or No).
6: not applicable, no new file is added under any chk3 component glob; the helper goes in the existing types.ts and the rows reuse Rows.
7: applies, sections 4 and 7 (grep found report-shell-fields:101, k2b:42 and :44-51, report-schema:193 and :198-207, engine-inputs-bind:21, report-page.logic:34-40, customer-report-read:158 and :169, admin :411 and :432; all on the Files line).
8: applies, sections 2 and 3 (each row's column and when it holds a value: the through-lot lineage CASE, in_sixplex_area NULL unclassified, on_policy_road NULL until enrich_parcels pass 1 and false on a stale layer; the helper reads the form value of ReportPage.tsx:31 at the press).
9: applies, section 6 step 9 (the props `props` member has no writer; the hand step is written once, last).
10: applies, the Files line is in the card Description only; this plan refers to it.
11: applies, sections 4 and 5 (red.out and review records written once, last; a second write takes the next number; the lane claims round-239 once).
12: applies, section 2 Layout (375 px: label left and value right, wrapping; tablet and wide one column; T8).
13: applies, section 2 (F16's Not yet available from page-text.json:103, ruled RR-0661 A2, its why naming RR-0742 item 2; F15 and the six others show the dash from format.ts:69-72; labels from open-questions.md:674 and :678).
14: applies, section 11 (task-484 folds 13 and 16, the round-2 NITs, task-497's LOWs and the neighbourhood name source are listed).

## UNVERIFIED
- The measured diff: all sizes are estimates from measured analogs.
- Generator flag names for consumer-registry.mjs and report-fields.mjs --write.
- Whether is_irregular has a lineage column: a never-checked lot may read No.
- How many lots carry a stale-layer false in on_policy_road.
- The range of zoning_holding values and of exception_number (Q3's count).
- The census mobile-product.json writer (task-484 commit 2 mirrored it).
- Whether admin :411 and :432 move.
- rule-lists.mjs resolve was not run; rows were read by hand.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.
<!-- SECTION:NOTES:END -->
