# BL-MCWEB71 report (task-71, McWeb card 6, MF-87) — work commit landed; station suite owed

Worktree /Users/brettpreston_macmini/Buildo-wt-mcweb71, branch wf2/mcweb71, cut tip a4dcdf0ca. Provider: claude (money and admin).

## Landed
- Commit 0: 917b1cc7a (prereg-MF-87-1.json, round 207 claimed by mkdir ~/Buildo-scratch/ids/round-207; docs/reports/panels/MF-87.json; task file). Gate --commit-msg: GATE OK; hooks passed.
- Docs-only: f39be45ab (task-72 absorbed into task-71: dated note + label dead; stays LATER). Gate OK; hooks passed.

## Work commit: 8f689edf4 (after one fix)
The first attempt (C1-C6 + T1-T8) was refused by the pre-commit related run:
  FAIL src/tests/control-panel-text-var.logic.test.ts > T2 ... > accepts price_test123 on the Basic key and sends '"price_test123"'
  AssertionError: expected undefined to be '"price_test123"' (line 140)
  Test Files 1 failed | 12 passed | 2 skipped (15); Tests 1 failed | 278 passed | 8 skipped (287)
Full hook output: /Users/brettpreston_macmini/Buildo-scratch/lanes-20261126/BL-MCWEB71/green.out (lines 6514-6538).
Reading (UNVERIFIED until re-run): a test-side defect. The find at line 139 matches the raw SQL with /SET variable_value = COALESCE/, but the SQL has several spaces after variable_value (control-panel.ts UPDATE), so the find returns undefined. The trimmed-value test on the same UPDATE passes (the scripted fake collapses whitespace). Verified: control-panel.ts:667 sends JSON.stringify(text) as params[2]; only the test match was wrong. Fixed on the orchestrator go: that find now collapses whitespace before matching (test file only). Re-run through the real hooks: related run 13 files passed, 2 skipped; 279 tests passed, 8 skipped; rc=0 (green.out).

## Red evidence
- docs/reports/reviews/task-71/red.out: tests + task file staged, refused at the whole-project typecheck (the new tests import names that did not exist).
- docs/reports/reviews/task-71/red-2.out: the two new test files set aside; the related run failed 11 tests (T4, T5 clearing, T6 in-length ids and audit).

## Checks before the work commit
- src-sql-ledger --check: STALE on control-panel.ts, rewritten with --write (on the Files line), then fresh.
- generate-surface-registry --check: clean (174 rows). rule-lists page --check: current. npm run typecheck: clean.

## Tests that read or pin changed files (reading)
- control-panel.logic.test.ts (GROUPS vs seed, seed kinds): pass (GROUPS and LOGIC_VAR_ENUMS unchanged) — green in the hook run.
- control-panel-string-var.logic.test.ts :158, :172: pass (closed-list refusal unchanged) — green in the hook run.
- control-panel.ui.test.tsx :156-214 (one render path; zero rows no section): pass (the Stripe group is a div, its missing lines are p) — green.
- control-panel.api.infra.test.ts :245 (fault is 500), A2-A5: pass — green.
- contracts.infra.test.ts (tradeSlug max in control-panel.ts): unchanged, pass by reading.
- migration-322-plan-checkout.infra.test.ts :84-86 (keys out of the seed): seed untouched, pass by reading.
- surface descriptors/census citing control-panel.ts and the configs route by line (scripts/surfaces/platform_shared/F16/contracts/contract_admin_control_panel_configs.descriptor.json, admin_control_panel.descriptor.json, census admin-existing.json, contracts.json): now stale by line, left as the plan says (C6); the tests that read census/contracts.json (consumer-parcel-lookup, spec-notes-1b, rule-lists-table, search-reports-left) read other entries: pass by reading, UNVERIFIED.
- mcfrontend-queue.infra.test.ts and mcfrontend-status.infra.test.ts read the queue file: MF-87 status line now RUNNING in the existing format; not run by the related run? UNVERIFIED until the station.
- src/tests/db/text-settings.db.test.ts (T8) runs only under the DB test route; not run by the hook.

## Deviations recorded in the task notes
Group drawn in a div (not a section) so the zero-rows lock stays green; non-string value on a text key refused; a non-object stored map refused; store file not edited.

## Not done
Station suite, output review (code-review lens), FINDINGS, grounder, close. Operator steps 1, 2, 4, 5 untouched.

STATUS: ready (for the station suite; output review and grounder owed)

## Station round 1: FAIL on 8f689edf4, fixed in ee5068c61
The station failed case A of non-null-assertion-comment.logic.test.ts and search-parser-guard.logic.test.ts: "src/lib/admin/control-panel.ts: not in the pin, 4" (00_engineering_standards.md:47, section 2.3). All four `!` were mine, in writePriceProductMap (TEXT_SETTINGS[k]! three times and one trailing map_product!). I took them out with a real guard: a key-to-product Map built once from text-settings.json, checked for undefined; a miss throws a plain Error, which the route turns into its fixed 500. No ceiling or pin edited. Real hooks: related run 13 files passed, 2 skipped; 279 tests passed, rc=0 (fix1.out). Re-checked: typecheck clean, src-sql-ledger fresh, surface-registry clean, rule-lists page current. A grep finds no `!` left in control-panel.ts. The two lock tests were not in the related run: UNVERIFIED until the station re-run.
STATUS: ready (station re-run owed)

## Output review round 1 (after STATION PASS on ee5068c61)
Records commit 81921ebef. Lens code-review only (the brief's set). Material a4dcdf0ca..ee5068c61 over the Files line, exempt paths out; one input docs/reports/lanes/2026-11-26/BL-MCWEB71/in-out-code-review-p1.txt (chunk 1 of 1); context docs/reports/reviews/task-71/context-r3.md (new this round). Output out-code-review-p1.txt sha256:c1ff97b8b87e, 3 findings: #1 MED (route.ts:145, refusal 400 not logged), #2 LOW (pattern compiled per call), #3 NIT (stale map line of another product kept). VERDICT PASS. Untriaged; FINDINGS.md; grounder owed (RR-0359). Task stays RUNNING.
STATUS: ready (grounder owed)

## Round 1 grounder (Cairn-Ground-O71)
2 CONFIRMED, both recorded (out-code-review-p1#1 ruled LOW from the lens's MED; out-code-review-p1#3 NIT), 1 REJECTED (out-code-review-p1#2). No fix, no fix commit, no round 2 (RR-0385). GROUNDER.md and TRIAGE.md copied byte for byte into docs/reports/lanes/2026-11-26/BL-MCWEB71/. Task set BUILT, not DONE: the card is done only after the operator's manual Stripe test-mode drill (plan section 7, RR-0529 item 3). Operator steps 1, 2, 4 and 5 remain.
STATUS: ready to close
