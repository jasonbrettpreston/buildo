STATUS: BLOCKED · mcreport484 · session 12 (continued after the orchestrator's merge 32125f7da) · fix commit 37a98fa65 station PASS; round line 2d479ff88; round 2 lens-input refused at the default size on Spec 135

# Session 12 report, part 2
## Commits
- 32125f7da (orchestrator): merge of origin 7a7df031c.
- 37a98fa65 fix (FIX-LIST items 1-4 exactly): format.ts formatDataDate(v, dmy) with project.ts passing formatDateDmyFixed (format.ts must import nothing: admin-report-preview-live.logic.test.ts:149 and report-projection-settings.logic.test.ts:28 lock it, so the grounder's "reuse" is done by passing it in, the file's own pattern for the factor); Spec 135 FE-64 dated note, Spec 136 regenerated (+1 dated note), rule-lists-by-kind.md and 00_system_map.md regenerated (both on the Files line); tracked.ts favouritePick null for an Option 3 favourite with no usable count, size or shown state; ReportBinding.tsx unloaded state to the first option section only; the pictures assertion, four retitles, the position-kind sentence, the re-measure header sentence, the MF-106 Status line. No golden or pin moved.
- 2d479ff88 records: TRIAGE.md 7 fixed lines (fixed:37a98fa65 <path>); --outcomes checked 12 ids, clean; the Final Summary round block.
## Evidence
- Phone red: station FAIL 32125f7da, mobile-tests only (1 failed of 1279, T9 "Expected: 1 Received: 8"): ~/Buildo-scratch/push-station/fail/32125f7da5cea1d68c0e54a463a8ce935515dab2.fail, s12/phone-red-mobile-tests.log, s12/station-phone-red.out.
- Web red: s12/red.out (Tests 4 failed | 80 passed). The pictures length assertion passed at red: the selector finds the pictures; the lock was not vacuous.
- Green: s12/green.out (Test Files 27 passed | 3 skipped; 927 passed; GATE OK; POLICY CHECKS OK 11 files). Refused tries: s12/fix-try1.out (system map drift; remedy named: npm run system-map), s12/fix-try2.out (gate C FAIL:C:cite-not-in-rules:FE-64: the message named FE-64, not in the prereg rules; removed from the message).
- Current-checks 10/10 on 37a98fa65: s12/current-checks-37a98fa65.txt. Station PASS 37a98fa65: ~/Buildo-scratch/push-station/pass/37a98fa654fe1ac8c7aca9bf0361c387472e6f9e.pass (s12/station-37a98fa65.out).
## Refusals and denials
- lane-guard B4 blocked a `git stash list` I had put into a read-only command; not retried (unneeded).
- Station refused once for SUITE.lock held by mcreport486; waited for it to free.
- Round 2 lens-input refused (default size): "file docs/specs/02-web-admin/135_mcfrontend_decisions_register.md is 89304 characters of diff and cannot be split inside a file: at most 82814 fit one input beside the rule list part of 0 (bound 120000); report it to the orchestrator". Stopped. context-r4.md is written (untracked); the round 1 in-/out- files are untouched.

STATUS: BLOCKED · mcreport484 · session 12 · two commits landed (eab603ceb records, 237292361 phone red test); the push station refused the phone red run because origin moved (7a7df031c, task-488); no fix commit yet; tree clean at 237292361

# Session 12 report

## Commits
- eab603ceb (records only): docs/reports/lanes/2026-12-01/mcreport484/GROUNDER.md (cmp-identical to grounder-r1/GROUNDER.md) and TRIAGE.md (the 5 wontfix lines p2#5, p3#1, p4#4, p6#1, p6#4, reasons verbatim from OUTCOMES.md). Hooks green (grounder-r1/commitA.out). check-lane-close --outcomes: "checked 12 ids", refusing only the 7 fixed ids, which need the fix commit's sha (form fixed:<sha> <path>, check-lane-close.mjs:226-247). The task file is untouched.
- 237292361: mobile/__tests__/reportPage.behaviour.test.tsx T9 "a failed Tracked Lots read" now expects one heart.unloaded line on the page, on the first option frame (G7-2), plus the task note (backlog CLI --append-notes). Landed alone because the commit hook does not run phone tests (s12/phone-red-commit.out: "skipping the related-tests run"); the red is to be shown by the station.

## Refusal (stopped here, not worked around)
- station.sh suite on 237292361: "STATION REFUSED: HEAD 237292361 does not contain origin/wf1/mb-rulings tip 7a7df031c. Rebase onto the tip with a new commit first" (s12/station-phone-red.out). The named remedy is a rebase, which the lane may not do; a merge would reach it another way, so I did not merge.
- Origin's change since the lane's base dc5e9ea78: 36 paths, all task-488 (its lane folder, reviews/task-488, loop scripts and their tests, Specs 69a, 124a); none is a path of the task-484 Files line.
- Ask: bring origin's tip into the lane (orchestrator's form), then run the station on that head (expected FAIL at mobile-tests on T9: the phone red), then the fix commit. Keeping the fix out until then is what keeps the phone red provable.

## Not done
- FIX-LIST items 1, 2, 4 (web red attempt, fix commit), current-checks, station, the TRIAGE fixed lines, the round line, round 2 inputs. Exact steps in NEXT.md.
- No tool call denied. No hook refusal. No push, no board merge, no worktree removed.

STATUS: RUNNING · mcreport484 session 11 · round 1 output review records commit 407af8040 (RR-0680 size setting 130000); 42 findings (CRITICAL 0, HIGH 0, MED 9, LOW 24, NIT 9); grounder owed; tree clean

# mcreport484 (task-484) session 11 report

## 1. Round 1 output review: records commit 407af8040 (parent bc0f6a0b3, station PASS)
- Setting: DEEPSEEK_REVIEW_MAX_CHARS=130000, operator ruling RR-0680 (MORNING-DECISIONS.md "## RR-0680", verbatim "yes"; this round only). Set only in the environment of the lens-input command and of the eight review calls (s11/run-lenses.sh). Nothing cut, nothing exempted.
- Context: docs/reports/reviews/task-484/context-r3.md (backlog-brief.mjs, 157,096 bytes).
- Diff (s8/make-diff.mjs re-run at bc0f6a0b3): launch e0a5e4c22 to bc0f6a0b3, 236 changed, 94 covered and not exempt, 0 outside the Files line; 644,858 bytes (s11/review-diff.txt, sha256 52b3d4a4edf1).
- lens-input: 8 chunks; in-out-code-review-p1..p8 = 94,362 / 35,496 / 89,347 / 94,717 / 94,420 / 92,940 / 92,619 / 59,510 bytes. Spec 135 whole in chunk 3; the task file is in chunk 1.
- Self-check before commit: no CLI dry form for inputs exists (check-lane-close.mjs CLI forms: <commit-msg-file> and --outcomes <dir>, which needs GROUNDER.md). Instead the close check's own exported chunkErrors (check-lane-close.mjs:87) with the coverage set computed as :928-937 (s11/check-chunks.mjs): 0 refusals before and after the commit; file_sha256 and prompt_sha256 of every output recomputed (s11/check-hash.mjs, lensPromptHash): 8 of 8 match.
- Outputs (sha256 first 12, findings): p1 18d4ff81365f 5; p2 9653948f9467 5; p3 c5557384b762 2; p4 fd0d33ba16b4 5; p5 bfd5b838c4d5 5; p6 9af9b91df90e 6; p7 0c9fddb348d2 7; p8 a513ab0469ba 7. Total 42: CRITICAL 0, HIGH 0, MED 9 (p1#1, p2#1, p4#1, p5#1, p6#1, p7#1, p7#2, p8#1, p8#2), LOW 24, NIT 9.
- FINDINGS.md: docs/reports/lanes/2026-12-01/mcreport484/FINDINGS.md (rule-lists.mjs findings). TASK holds task-484.
- Trailers: Task: task-484, McFrontend-Task: MF-106, Operator-Ruling: RR-0680. Hooks passed on the first try (s11/commit.out).

## 2. Close-order risk for the orchestrator
- The task file is in chunk 1. The close check recomputes each chunk as git diff L..HEAD; any commit that changes the task file after 407af8040 (other than the closing commit itself, whose staged change is not in HEAD) breaks chunk 1's binding (the task-480 precedent re-made its inputs for this). RR-0680 (2) (task-483) takes the card's own file out of the binding; until then, no task-file commit before the close.

## Denials and refusals
- None. No tool call denied, no hook refusal. No lens-input refusal at 130000. Board not merged; no push.

## Session 10 report (kept unchanged below)
STATUS: RUNNING · mcreport484 session 10 · RR-0674/RR-0676 applied in one commit bc0f6a0b3 through the real hooks (red first); current-checks 10 of 10 on the clean tip; station PASS on bc0f6a0b3; review inputs NOT made (RR-0675: the lens-input fix runs first); tree clean

# mcreport484 (task-484) session 10 report

## 1. The Option 8 name commit (RR-0674 "Option 8 name: Houseplex (6 Units)"; RR-0676 "1 belongs to the decision above" = session 9 option 1): bc0f6a0b3
- Text: page-text.json option.o8.title "Houseplex (6 Units)" (dated note on its $comment quoting both rulings); mobile_tracked_lots.content.json tracked.option_name_o8 "Houseplex (6 Units)". Option 3 stays "Houseplex".
- The B2 digits lock (src/tests/admin-report-preview-live.logic.test.ts): kind union gains 'ruled_name'; one entry { option.o8.title, count 1, kind ruled_name, why citing RR-0674 and RR-0676 }; the (c) key list pin gains 'option.o8.title'; the no-exception check unchanged; a dated note under the "the list only shrinks" comment names the ruling. Nothing else in the lock changed. NOTE for the grounder: the (c) test title still reads "the three entries and the eight position labels" (left as is because the brief said nothing else in the lock changes).
- Pins: src/tests/surfaces/report-shell-fields.logic.test.ts new case (o3 "Houseplex", o8 "Houseplex (6 Units)"); mobile/__tests__/trackedScreens.golden.test.ts :142 Option 8 favourite name "Houseplex (6 Units)" (dated comments).
- Red: s10/red.out, a refused commit attempt with only the three tests and the task file staged: 3 failed (B2 (a) unexplained/stale option.o8.title, B2 (b) the same extra stale line, report-shell-fields o8 title ['Houseplex','Houseplex'] vs expected). An earlier attempt (s10/red-try0-typecheck.out) was refused by typecheck on my own test's return type (string | undefined), fixed before the real red.
- Green: s10/green.out, the landed commit on the first try: related run Test Files 5 passed, Tests 296 passed (report-shell-fields, report-golden-parity, report-page.logic, surface-conformance, admin-report-preview-live); GATE OK; POLICY CHECKS OK (6 files). Trailers: Task: task-484, McFrontend-Task: MF-106, Operator-Ruling: RR-0674 (MD:3450), RR-0676 (MD:3460).
- The surface-conformance, report golden (report-golden-parity) and page golden (report-page.logic) tests were reached by path through the related run: each carries one dated comment line (no pin moves), the session 8 precedent; the phone tracked golden test ran at the station.
- Regenerated (same commit): report-presentation.json, report-v2.decl.json (inputs hash only), the 72 report goldens, page goldens (38 of 45 changed) and the landing sample fingerprint, the 8 Tracked Lots goldens (tracked-golden-capture --write) and their phone copy and slice (emit-mobile-surfaces --write). Mobile props (s5/props.ts): no change. Report field inventory: no change.
- Dated task note through the backlog CLI quoting both rulings.

## 2. Current-checks and the station
- Current-checks on bc0f6a0b3 (s10/current-checks-bc0f6a0b3.txt): emit-mobile-surfaces, surface registry, rule-lists page, report-fields, surface-validate, report-schema, seed-report-v2, report-page-capture, report-capture, tracked-golden-capture: 10 of 10 rc=0.
- Station on bc0f6a0b3: PASS (~/Buildo-scratch/push-station/pass/bc0f6a0b332f498ac744b56ee97f5f8d1da97b7f.pass; s10/station-bc0f6a0b3.out): typecheck, mobile-typecheck, mobile-tests, suite all rc=0.

## 3. Grounder lists
- Session 6 item 3 (Option 8's Tracked Lots name) marked "[settled by RR-0674/RR-0676]", text kept. No other "for the grounder" item names the Option 8 name; every other item unchanged.

## Denials and refusals
- None. No tool call denied, no hook refusal other than the red attempts themselves. Board not merged; no push; review inputs not made.

## Session 9 report (kept unchanged below)

STATUS: STOPPED · mcreport484 session 9 · RR-0674 (Option 8 name "Houseplex (6 Units)") NOT applied: the only digits lock on page texts has no kind for a ruled name and forbids an exception entry; stopped before any edit or commit, as the orchestrator's brief says; tree clean at 22579e62d

# mcreport484 (task-484) session 9 report

## 1. What blocks the commit (exact lock text)
File src/tests/admin-report-preview-live.logic.test.ts, describe "B2: no number reaches the page through a content text, except the listed entries (fe.05)" (task-442 T3):
- :206 (comment) "The list below is fail-closed both ways ... the list only shrinks."
- :209 `interface DigitText { key: string; count: number; kind: 'legal' | 'input_hint' | 'position' | 'exception'; why: string }`
- :238-243 (a): every `page` text of report-presentation.json holding a digit must be explained by an entry. "Houseplex (6 Units)" in option.o8.title is one digit run, so with no entry (a) fails "unexplained: option.o8.title (1 digit run)".
- :252 (c) "the list holds exactly the three entries and the eight position labels, none of kind exception, each with a why (the list only shrinks)"
- :253 `expect(DIGIT_TEXTS.map((e) => e.key)).toEqual(['legal.line', 'sheet.width_placeholder', 'sheet.depth_placeholder', ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `option.o${n}.label`)]);`
- :254 `expect(DIGIT_TEXTS.filter((e) => e.kind === 'exception')).toEqual([]);`
None of the four kinds fits: legal (legal copy, fe.18), input_hint (an entry-box example), position (the ordinal "Option N", RR-0661 Q4); "6 Units" is a unit count, not a position; exception is refused by :254. So the only ways through are a new kind or an exception entry: the STOP case of the brief.

Searches for an existing ruled-text mechanism (rule 9), none found one for a digit in a page text: grep -n -i "ruled\|allow\|exempt\|kind" src/tests/surfaces/report-no-maths.logic.test.ts (that lock scans renderer code, its only exemption is the file sampleScene.ts, RR-0601/0608); grep -rn -i "ruled.text\|ruled_text\|ruled figure\|RULED_TEXT" src/tests scripts/surfaces/_schema docs/specs/02-web-admin/136_mcfrontend_handbook.md (hits are pending texts and report-checked lines, no digit list); grep -n "fe\.05" in Spec 136 (:46, lock report-no-maths) and gate-mobile-compliance.infra.test.ts (gate B scans phone code literals, not content).

## 2. The other two places are not blocked
- Report shell lock src/tests/surfaces/report-shell-fields.logic.test.ts:46 already lets a title carry a digit (`p.role !== 'label' && p.role !== 'title'`; header :9 "except the fixed position label "Option N" and a fixed title"). No change needed there.
- Tracked Lots name: no digits lock on the Tracked Lots content (searched: option_name and digit patterns in parcels-tracked.infra, trackedScreens.golden, trackedPage.behaviour, surface-conformance, surface-validate). Only mobile/__tests__/trackedScreens.golden.test.ts:142 pins the name 'Houseplex' (a pin move). My session 6 "Houseplex" was a lane choice, not a lock.

## 3. The two smallest options (for the operator or the orchestrator)
1. A new kind for a ruled name: DigitText kind gains 'ruled_name'; one entry { key: 'option.o8.title', count: 1, kind: 'ruled_name', why: 'task-484: the operator-ruled name "Houseplex (6 Units)" (RR-0674); a fixed title, not a value of the lot' }; (c) :253 gains that one key; :254 (no exception) unchanged. The same shape as the session 5 'position' kind (already listed for the grounder as a widening of the task-442 lock). Needs a word that RR-0674 covers this kind (it rules the text, not a kind).
2. No new kind: rename 'position' to one kind for a fixed text an operator ruled ('ruled'), covering the eight "Option N" labels (RR-0661 Q4) and option.o8.title (RR-0674), each why naming its ruling; (c) gains the one key; :254 unchanged. Same lock strength, but it changes the existing kind's name and meaning.
Not offered: an exception entry (refused by :254 and by the brief).

## 4. Once one option is ruled (the commit is ready to make; nothing is staged)
- page-text.json option.o8.title -> "Houseplex (6 Units)" (o3 stays "Houseplex"); mobile_tracked_lots.content.json tracked.option_name_o8 -> "Houseplex (6 Units)".
- Red first: pins in report-shell-fields (o3 "Houseplex", o8 "Houseplex (6 Units)"), admin-report-preview-live B2 (the entry by the ruled option), trackedScreens.golden :142.
- Regenerate: report-presentation.json, report-v2.decl.json if moved, page goldens, report goldens, mobile props (s5/props.ts), mobile slice and tracked goldens (s6/tprops.ts), landing sample fingerprint (its own title already reads "Houseplex (6 Units)"), report field inventory; then surface-conformance, report and tracked golden tests by path; trailers Task: task-484, McFrontend-Task, Operator-Ruling: RR-0674; dated task note quoting RR-0674.
- REPORT "for the grounder" items on the Option 8 name (session 6 item 3) are NOT yet marked settled: that marking goes with the commit.

## Denials and refusals
- None this session. No tool call denied, no hook refusal. No commit, no edit in the worktree, no station run (nothing changed since the PASS on 22579e62d).

## Session 8 report (kept unchanged below; copy also at s8/REPORT-s8.md)

STATUS: RUNNING · mcreport484 session 8 · station fix 3 (5546f81d8), the footer date commit (8bfca734b) and its station fix (22579e62d) landed through the real hooks; station PASS on 22579e62d; round 1 review inputs NOT made: lens-input refused one file over the room (Spec 135 diff 88,651 characters, room 84,978), reported to the orchestrator; no records commit; tree clean

# mcreport484 (task-484) session 8 report

## 1. Station fix 3 (the orchestrator lifted the two-round limit for the four web failures of 72ec9fa89): 5546f81d8
- (a) ReportBinding.tsx groupRows: a why comment above each of the two new `!` (lines from at(), which only returns indexes of s.parts). Undocumented count back to 5 = the ceiling (not raised). Proof: s8/bangs.mjs (the test's rule: a comment on the line or the line above, TypeScript AST) prints 5 UNDOC, the same seven `!` as before minus the two. The two 2.3 tests (non-null-assertion-comment, search-parser-guard) are not on the Files line and may not be edited (only task-441 edits that list), so the related run could not reach them; the station then ran them green.
- (b) report-honest-k2.logic.test.ts K2 Q1: loops only option sections holding a size.panel part (fold 19) and asserts o1, o2, o3 are among them (o4 to o8 hold none; measured from report-page.json).
- (c) surface-validate.logic.test.ts: S-sbind pin 668 -> 674 strings, dated comment; measured with surface-validate --check on the tree.
- Run by path before landing: the commit's related run ran report-honest-k2 (4 tests) and surface-validate (51 tests), all passed (s8/fix3-try1.out; GATE OK, POLICY CHECKS OK). Task note appended through the CLI.

## 2. The footer date commit (fold 2; RR-0661 Q2, RR-0664): 8bfca734b
- Red first: s8/fd-red.out, a refused commit attempt with only the lock and the task file staged: typecheck TS2305 (format.ts has no formatDataDate). Copied as docs/reports/red-evidence/MF-106/footer-date-lock-red.txt (same form as the heart row's .txt).
- Lock src/tests/surfaces/report-footer-date.logic.test.ts (new): (a) the kind in binding-sources.json (register FE-64, resolver migration_column, table bylaw_resolution_lots, file migrations); (b) the declared field bylaw_resolution_lots:resolved_at, RS-1 green, two planted refusals (a non-column member; the same member under parcels); (c) the footer G2 part bound (field resolved_at, rule data_date, not pending) and the page text "Data as of {date}"; (d) the producer's "Data as of 2026-11-30", the Toronto day not the UTC day, no value for null / not a date; (e) PARCEL_SQL reads (SELECT l.resolved_at FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS resolved_at, no interpolation.
- What landed: binding-sources.json new kind + dated note in $comment; report-schema.mjs loadInputs table_columns + RS-1 resolves a migration_column member against its own table (parcels when no table); seed-report-v2.mjs field parcel.bylaw_results.resolved_at (identity section, type text, live); page-text.json footer.data_as_of + dated note; report-page.json footer G2 = { field resolved_at, rule data_date, key footer.date }; format.ts DATA_DATE_RULE, formatDataDate (en-CA, America/Toronto, the what-we-checked fmtDate form); project.ts Source kind bylaw_resolution_lots, pageBindings ties rule and source both ways, the producer fills the page text; read-stored.ts RESOLUTION_COLUMNS, the column inside the one static parcels statement, readLotFacts carries it in columns.
- Spec 135: the footer data date row after the heart row (RULED 2026-12-01, RR-0661 Q2 and RR-0664 verbatim, lock and red evidence cited), Next free id FE-65 by dated note (FE-64 was already claimed in ~/Buildo-scratch/ids/FE-64). Message names no row id (RR-0672 fallback; grep of the message for the id: 0).
- Policy ledger row { chk3-binding-source, binding-sources.json, MD:2026-12-01:3400, "1. Go 2. why is this protected? What are you talking about. approved" }; trailer Operator-Ruling: RR-0664 (MD:2026-12-01:3400, ...), RR-0661. POLICY CHECKS OK (11 files).
- Panel record MF-106.json: the binding-sources blocker marked CLOSED 2026-12-01 (RR-0664, prior text kept after the prefix) and a dated note naming the new source, lock, red evidence and ledger row.
- Regenerated: report-v2.decl.json, report-presentation.json, docs/reference/maxbld-report-v2-schema.md and sample, Spec 136, surface-rule-map.json, rule-lists-by-kind.md, 00_system_map.md, src-sql-ledger.json, 72 report goldens, page goldens (38 of 45 changed), 5 mobile props (s5/props.ts), landing sample fingerprint (no landing text moved). consumer-registry and target-files made no change. report-fields --write made no tracked change.
- Pins moved (dated comments): report-binding source kinds seven -> eight (+ bylaw_resolution_lots); report-shell-fields STORED_SOURCE + bylaw_resolution_lots; admin-report-preview-live F bound rules + data_date; customer-report-read T11 (b) lot columns = parcels columns + resolved_at. surface-conformance.logic.test.ts staged with a dated comment only (no pin moves) so the related run reached it.
- Refused attempt: s8/fd-try1.out (2 failed: the admin-report-preview-live and customer-report-read pins above). Green: s8/fd-try2.out (Test Files 28 passed, 3 skipped; Tests 957 passed; GATE OK; POLICY CHECKS OK).
- Files line (backlog CLI, dated note, RR-0570): scripts/analysis/report-schema.mjs, docs/reports/policy/policy-ledger.json, docs/reports/red-evidence/MF-106/footer-date-lock-red.txt.

## 3. Current-checks and the station
- Current-checks on 8bfca734b (s8/current-checks-8bfca734b.txt): emit-mobile-surfaces, surface registry, rule-lists page, report-fields, surface-validate, report-schema, report-page-capture --check, report-capture --check: 8 of 8 rc=0.
- Station on 8bfca734b: FAIL, 1 web test (fail file ~/Buildo-scratch/push-station/fail/8bfca734b48a49556d2e482d5d9bb20a2ecc7ae0.fail): src/tests/surfaces/site-footer.ui.test.tsx (c) pinned the pending marker on G2. The four failures of 72ec9fa89 are gone; phone typecheck and tests rc=0.
- Fix (one more round, as the orchestrator allowed): 22579e62d, test only: (c) asserts G2 is a value with no pending marker (dated comment); the test joins the Files line (CLI, RR-0570). Hooks green (s8/fdfix-green.out: site-footer 5 passed; GATE OK).
- Station on 22579e62d: PASS (~/Buildo-scratch/push-station/pass/22579e62d12029c47cbac3a188c5430f08ea2a77.pass; s8/station-22579e62d.out). Ready on hooks and suite at 22579e62d; the review round is still owed.

## 4. Round 1 output review inputs: REFUSED by lens-input, not made
- backlog-brief.mjs wrote docs/reports/reviews/task-484/context-r3.md (removed again, uncommitted, so the next attempt writes r3 fresh).
- The diff: the brief's literal command covers only the launch Files line, but the close check recomputes the covered paths from the launch AND current Files lines (scripts/hooks/check-lane-close.mjs:928-935). s8/make-diff.mjs builds it that way with the repo's DIFF_ARGS: launch commit e0a5e4c22, 235 changed, 93 covered and not exempt, 0 outside the Files line; s8/review-diff.txt, 640,054 characters.
- lens-input refusal, verbatim: "rule-lists: file docs/specs/02-web-admin/135_mcfrontend_decisions_register.md is 88651 characters of diff and cannot be split inside a file: at most 84978 fit one input beside the rule list part of 0 (bound 120000); report it to the orchestrator". The brief says to report this at once. No lens ran, no FINDINGS.md, no records commit; finding counts: none.

## For the grounder (session 8, listed, not ruled)
1. A lot with no by-law results row shows the dash in the footer (the value rule), not "Not yet available"; the page goldens show the dash (their response fixtures carry no date and are never changed).
2. The date form is the en-CA day in Toronto (YYYY-MM-DD), copied from the loading screen's By-law results dated line; the mock shows only "Data as of" with no date form.
3. The new field is not on the S-001 field_whitelist (RS-2 covers parcels paths only); it is served in the page response values like every page value.
4. The data_date rule fills a page text in the producer (like reason_text fills a status text); the two §2.3 tests were proven by the station, not by the commit's related run.

## Denials and refusals
- One Bash call refused by lane-guard B1 (a heredoc writing the lock test carried the test runner's import name whole); the file was written with the Write tool instead (a test file, not a lane report). Not retried as a shell call.
- lens-input refusal above (reported, not worked around).
- No other denial. Tree clean at 22579e62d except the untracked mobile/node_modules link. Board not merged.

## Session 7 report (kept unchanged below, including its items for the grounder and the session 6 and 5 reports)

STATUS: RUNNING · mcreport484 session 7 · commit 5 landed (884ce675b) with two station fix commits (e549652e2, 72ec9fa89) through the real hooks; the footer date commit NOT started; station on 72ec9fa89 FAILED 4 web tests (phone tests all pass), two fix rounds spent, stopped; no ready claim

# mcreport484 (task-484) session 7 report

## Commit 5 (the heart bindings with the heart row, fold 10): 884ce675b
- Red: s7/c5-red.out, a refused commit attempt with only the five test files and the task file staged: typecheck TS2769/TS2322 (ReportPage has no heart prop). Message s7/msg-c5-red.txt. Copied as red evidence into docs/reports/red-evidence/MF-106/heart-row-lock-red.txt (a .txt, as MF-19/MF-40/MF-42; a typecheck refusal, not a test-runner JSON report).
- Refused green attempts (s7/c5-try1.out to c5-try3.out): try1 "report-fields DRIFT ... rerun with --write" (remedy named by the gate; ran it); try2 report-page.ui source check refused a quoted decl field name ("hidden" from type="hidden"; changed to a boolean attribute) and C-12 "ReportPage.tsx: C-2b structural findings 94, pinned 91" / "C-8 structural findings 181, pinned 175"; try3 the same pins (re-measured, moved).
- Green: s7/c5-green.out (related run Test Files 20 passed, Tests 459 passed; GATE OK; POLICY CHECKS OK, 14 files). surface-conformance.logic.test.ts was staged (dated comment + pins) so the related run reached it, as the brief asked.
- What landed: ReportBinding.tsx heart row per option frame above the picture from the host's HeartState (reportProps third argument), selected / busy+disabled / 44 pt, name heart.mark|heart.marked + the label part, closed action heart with the option id, heart.failed on the frame of the failed press, heart.unloaded where the heart would be; SurfaceRenderer.tsx action heart + icon Heart; ReportPageHost.tsx plumbing; useTrackedLots.ts writeFavourite (PATCH, 200 must echo), useTrackedLotWrites.favourite (withFavourite on 200 then the logged refetch), useHeart (ref cleared in finally, busy, success/error haptics, failure keeps prior state, press on the favourite clears); trackedLots.ts withFavourite; [parcelId].tsx useHeart(parcelId, trackedList, tracked); reportPage.ts heart classes + REPORT_HEART; content file + 4 texts, slice re-emitted; web ReportPage.tsx optional heart prop (form posting favourite; no prop draws nothing).
- Spec 135: the heart row after FE-62 (RULED 2026-12-01, lock landed with commit 5, red evidence cited), Next free id FE-64 by dated note; message names no row id (RR-0672 fallback). Regenerated Spec 136, surface-rule-map.json, rule-lists-by-kind.md, 00_system_map.md, report field inventory.
- Tests: new src/tests/surfaces/report-favourite.logic.test.ts (the lock); report-page.ui.test.tsx (web heart); reportPage.behaviour T9 (host heart + useHeart); useTrackedLots.test (writeFavourite, withFavourite); surfaceRenderer.smoke (heart action, Heart icon).
- Pins moved: surface-conformance ReportPage.tsx C-2b 91 -> 94, C-8 175 -> 181 (dated comment).
- Files line (backlog CLI, dated notes, RR-0570/RR-0672): docs/specs/00-architecture/00_system_map.md, docs/reports/red-evidence/MF-106/heart-row-lock-red.txt; later the four phone route tests below. rule-lists and check-task-files did NOT refuse the red-evidence path.

## Station runs (the phone tests ran for the first time since commit 3)
1. 884ce675b: FAIL mobile-tests 7 suites / 66 tests (s7/station-884ce675b.out; run 884ce675b-20261201-161957). Causes: the four report-route tests mock the tracked-lots hook without useHeart; SCREEN_CONTENT_KEYS lacked the heart keys; latent since commit 3: reportScreens.golden T2 RED planted the o1 title (a page text since commit 3); latent since commit 4: trackedScreens.golden T5 forbade "Your favourite".
   Fix 1: e549652e2 (hooks green, s7/c5fix-green.out): mocks + useHeart: () => null, the four keys, T2 re-planted on o1-cost-value, T5 drops Your favourite (dated comments). Files line gains the four route tests.
2. e549652e2: FAIL mobile-tests 1 test (T2 RED line order). Fix 2: 72ec9fa89 (test only, hooks green, s7/c5fix2-green.out).
3. 72ec9fa89: mobile-typecheck rc=0, mobile-tests rc=0 (1279 passed), web suite FAIL 4 of 30241 (run /Users/brettpreston_macmini/Buildo-scratch/push-station/runs/72ec9fa89-20261201-162422; fail file ~/Buildo-scratch/push-station/fail/72ec9fa89d397f2513caa9ff8c47101c41b1f706.fail). All four are latent from commits 3 and 4 (their related runs did not reach these files); none from commit 5:
   - src/tests/non-null-assertion-comment.logic.test.ts and src/tests/search-parser-guard.logic.test.ts (the same §2.3 check): "mobile/src/components/surfaces/ReportBinding.tsx: 7 undocumented, above its ceiling 5" (the new ! in groupRows of commit 3, 265e79167). Remedy the test names: a why comment on each ! (do not raise the number).
   - src/tests/surfaces/report-honest-k2.logic.test.ts:33 "TypeError: Cannot read properties of undefined (reading 'content')": the loop reads size.panel.why on o4 to o8, which carry no panel since commit 3 (plan fold 19: loop only sections holding a size.panel part; not done in commit 3).
   - src/tests/surfaces/surface-validate.logic.test.ts:110 pins "S-sbind ok (26 surfaces, 668 strings)", now 674 since commit 4 (the commit 4 pin move covered surface-conformance only).
   Not fixed: the brief allows at most two fix-and-rerun rounds; both were spent. Each fix is small (why comments on two !, one filter in the k2 loop, one pin 668 -> 674 with a dated comment).
- current-checks on 884ce675b and e549652e2: all five rc=0 (s7/current-checks-*.txt).

## FOR THE GROUNDER (listed, not ruled by the lane)
1. heart.failed wording "We couldn't save your favourite. Try again." is not operator words (modelled on RR-0536 track.failed); heart.unloaded is the plan's question 10 default.
2. The unloaded line is drawn on every option frame ("where the heart would be"), so eight times on a page.
3. The Heart icon joins the closed ICONS table (RR-0652 approves the heart, no ruling names the icon); the web draws an inline svg path; the hearted colour is report-amber-ink (no mock colour found for the heart).
4. ReportPage.tsx shrink-only pins raised C-2b 91 -> 94, C-8 175 -> 181 under fold 6.
5. The red evidence is a typecheck refusal (.txt), not a failing-assertion artifact; lock parts (c) and (d) are source-text checks of phone files (the phone runtime proof is T9, run at the station only).
6. trackedScreens.golden T5 lost its "Your favourite" ban (MF-55 is built), and reportScreens.golden T2 RED now plants the cost value instead of the title.
7. The web heart posts favourite to the mount's action; no server action exists yet (live web mount waits MB-44).

## Denials and refusals
- One tool call refused by the hook: an attempted "git reset -q" (a mistaken no-op, not needed) was refused: "BLOCKED by lane-guard B4: git reset is never used (binding constraint). Make a new commit instead." Not retried in any form. A report-writing call was also refused by lane-guard B1 (a runner name written whole in the report text); reworded, no command changed.
- The footer date commit not started (context budget; scope written to NEXT.md).
- Tree clean at 72ec9fa89 except the untracked mobile/node_modules link.

## Session 6 report (kept unchanged below, including its items for the grounder and the session 5 report)

STATUS: RUNNING · mcreport484 session 6 · commit 4 landed through the real hooks (d574dd410); commit 5, the footer date commit, current-checks and the station not started (stopped at a commit boundary near the context limit); no ready claim

# mcreport484 (task-484) session 6 report

## Commit 4 (the heart write path, folds 6, 8, 9): d574dd410
- Red: s6/c4-red.out, a refused commit attempt with only the three test files and the task file staged: typecheck TS2305/TS2724 (no PATCH export in route.ts, no setFavourite or FAVOURITE_OPTIONS in tracked.ts, no pageOptionIds in project.ts). Message s6/msg-c4-red.txt.
- Refused green attempts, each fixed and retried (outputs s6/c4-try1.out to c4-try3.out):
  - try1: "report-fields DRIFT: docs/reference/maxbld-report-field-inventory.md, ...json — rerun with --write" (the remedy the gate names); ran it.
  - try2: 3 failed in surface-conformance.logic.test.ts: (a) SV-SCREEN "fingerprint stale: mobile_tracked_lots.content.json" on all eight Tracked Lots goldens; (b) SV-SBIND "orphan content key tracked.option_name_o4" (latent since commit 3, 265e79167, whose related run did not reach this test) plus o5..o8 and tracked.favourite; (c) C-12 "ReportPage.tsx: C-2b structural findings 91, pinned 92 (fewer: lower the pin)" and "C-8 structural findings 175, pinned 171 (a new finding)" (also latent since commit 3). Fixed in the same commit (below).
  - try3: report-fields DRIFT again (the phone schema change); --write again.
- Green: s6/c4-green.out (related run Test Files 24 passed, 3 skipped; Tests 904 passed, 16 skipped, 1 todo; GATE OK; POLICY CHECKS OK, 13 files). 34 files changed. The db test (user-tracked-lots.db.test.ts (f)) is written, not run (no DB; it runs under test:db at the rehearsal).
- What landed:
  - tracked.ts: FAVOURITE_OPTIONS (frozen; every option section id of the page table, project.ts pageOptionIds, o1..o8); setFavourite (one UPDATE ... RETURNING keyed by the session uid and the lot; no row = 'not_found'; a same-value write returns the row; throws on a key outside the list); favourite per listed lot (null when unset or not a page option); pickRowOption(lineage, parcelId, favourite) (fold 8: a favourite not marked hidden is the row option, with its stored size when the formatter accepts it, else its id with no size; a houseplex favourite with no usable unit count is the name with no size; a hidden favourite falls back to the largest).
  - route.ts: PATCH (auth, parcel-tool gate, rate limit in the same bucket, strict TrackedFavouriteBodySchema, closed-list check 400 INVALID_OPTION, 404 "Lot not tracked", 200 ok({ parcel_id, favourite }), logInfo outcome set/cleared/not_found/bad_request, internalError 500); never meters. jsonOf shared by the two body readers.
  - types.ts: TrackedFavouriteBodySchema, TrackedFavouriteResponseSchema; TrackedLotSchema gains optional favourite; refines now "maxBuild null when optionId null" and "an option with no size is the favourite only".
  - Contracts: new contract_parcels_tracked_favourite.descriptor.json (C-074, MUTATION; states hit/unauthorized/rate_limited/error: the schema refused a not_found state, so 404 is an error class only); contract_parcels_tracked.descriptor.json: dated notes (data_story, under_126, notes), favourite on the whitelist, route and SQL line refs moved to the current lines. census contracts.json rows equal both descriptors (favourite inserted after tracked_add).
  - Tracked Lots phone part of fold 8 (moved here from commit 5 because SV-SBIND needs every content key used by a golden): content names o5 "Garden Suite + Detached house", o6 "Laneway Suite", o7 "Renovation (Expand Envelope)", o8 "Houseplex", and tracked.favourite "Your favourite: {v}"; TrackedBinding.tsx draws Your favourite when the server's pick is the favourite (also with no size, Max build Not yet evaluated); trackedLots.ts type and useTrackedLots.ts strict schema gain optional favourite with the same refines; tracked.situations.json edge_rows gains six rows (o4 largest; favourites o2, o5, o6, o7, o8); the eight goldens re-made from trackedProps (s6/tprops.ts) and re-emitted.
  - Regenerated: 127 surface registry (182 rows) and review queue, src-sql-ledger.json, report field inventory (md, json), mobile generated slice and goldens copy. consumer-registry --write and target-files made no change.
- Tests: parcels-tracked.infra (H PATCH: closed list equals the page's option sections and is frozen, 200 set/clear/same value, 404, eight 400 bodies, non-JSON 400, 401, 403, 429, 500 no raw text, never meters, one logInfo; L favourite: seven cases plus PATCH-then-GET; P pre-widening record never served; names lock o1..o8 + tracked.favourite; key pin + favourite), parcel-routes.security (PATCH joins every Tracked Lots case; uid scoping; strict 400; meter), user-tracked-lots.db (f), useTrackedLots.test (favourite cases), trackedScreens.golden (the new rows).
- Pins moved (from, to), each by dated comment: surface-conformance descriptors 181 -> 182; S-sbind strings 668 -> 674; ReportPage.tsx C-2b 92 -> 91, C-8 171 -> 175.
- Files line (backlog CLI, dated note, RR-0570): mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/fixtures/surfaces/mobile_tracked_lots/.
- FOR THE GROUNDER (listed, not ruled by the lane):
  1. ReportPage.tsx C-8 is a shrink-only pin; it was raised 171 -> 175 under fold 6 ("re-measure ... the ReportPage.tsx counts"); the four new C-8 findings came with commit 3's ReportPage.tsx change and were not listed one by one.
  2. Fold 9 "that list is checked against the page options currently shown" is built as a test that FAVOURITE_OPTIONS equals the page table's option sections; a favourite on an option the lot's lineage hides falls back at read time (fold 8). The PATCH does not read the lot's record.
  3. [settled by RR-0674/RR-0676] Option 8's Tracked Lots name is "Houseplex" (the page title of commit 3), not the Q3 default "Houseplex (6 Units)": no unit number in a name until the Option 8 card stores one.
  4. A lot with no current record (or the switch off) sends its favourite but no row option; the row then shows no option line.
- Not run by the commit hook (station only): the phone tests (reportPage.behaviour, reportScreens.golden, trackedScreens.golden, useTrackedLots, surfaceRenderer.smoke). Mobile typecheck passed by hand (npm --prefix mobile run typecheck). UNVERIFIED until the station.
- No denial this session. No refusal left open. Tree clean at d574dd410 except the untracked mobile/node_modules link.

## Session 5 report (kept unchanged below, including its decisions for the grounder)

STATUS: RUNNING · mcreport484 session 5 · commit 3 landed through the real hooks (265e79167); commits 4, 5 and the footer date commit not started; no station run; no ready claim

# mcreport484 (task-484) session 5 report

## Commit 3 (page table and projection): 265e79167
- Red, two refused commit attempts with only the test and task files staged:
  - s5/c3-red.out: typecheck refused (TS2305, no export mostSpaceOption) for the two most-space tests.
  - s5/c3-red-b.out: the same attempt with the two most-space files held aside in s5/hold (moved back after; they were untracked, never HEAD copies): 19 failed (report-shell-fields 8, report-page.logic 11).
- Refused green attempts, each fixed and retried (outputs s5/c3-try1.out to c3-try6.out):
  - try1: gate D CONSUMER-REGISTRY stale; remedy named by the gate: consumer-registry.mjs --write.
  - try2: drift "docs/specs/01-pipeline/55_source_parcels.md is STALE - run npm run target-files"; ran it; the spec joined the Files line.
  - try3 to try5: test pins (37, then 17, then 8 failed), moved in the same commit (list below).
  - try6: all tests passed; SPEC-DIFF (gate J) refused for consumer-registry.json and src-sql-ledger.json; met with the gate's own remedy B (a Spec-diff: N-A line in the body).
- Green: s5/c3-green.out (Test Files 50 passed, 3 skipped; Tests 1490 passed; GATE OK; POLICY CHECKS OK, 21 files). 142 files changed.
- What landed:
  - report-page.json: Options 4 to 8 after Option 3 (o4 scenario house_with_secondary_suite; o5 to o8 no scenario, frame only, pending "available" with owner in why: MF-107, MB-107, task-78 / MB-42, task-186 / task-187); labels and titles as page texts; tag on flag most_space_oN; every cost tile "available" (task-214); address = number, space, street, ", Toronto"; F3 = frontage, " × ", depth (len2); zone (text rule); laneway label content, value "available" (MF-85, RR-0661 Q3); footer date and copyright "available"; summary 8 items (o5 to o8 without unit); Coming soon retired; flags + most_space_o1..o8; pending_texts + available.
  - report-page.schema.json: pending enum + "available". page-text.json: 22 texts (pending.available "Not yet available", option.o1..o8 label and title, address.sep, address.city, lot.fd.sep, lot.laneway, tag.most_space).
  - Titles: o1 Detached House (Pitched Roof), o2 Detached House (Flat Roof), o3 Houseplex, o4 House with a Secondary Suite, o5 Garden Suite + Detached house, o6 Laneway Suite, o7 Renovation (Expand Envelope), o8 Houseplex (unit counts and roof form left to the option cards).
  - format.ts: len2 (two decimals, half-up on the hundredth) and the text rule. project.ts: mostSpaceOption (pure), response.flags (largest displayed size of shown options, tie to the lower option; none on gated, implausible or row-less lots), frontage and depth withheld with the size on an implausible lot. read-stored.ts: PARCEL_SQL selects frontage_m, depth_m, address_number, linear_name_full.
  - core.ts (new Files path): buildPage re-placed every unanchored section after an option with no scenario (undefined === undefined in the scenario-ad match); one guard.
  - ReportPage.tsx and ReportBinding.tsx: multi-part address and lot rows joined (separators are page texts); no details opener, panel or variances block on an option that carries none (o4 to o8).
  - report-page-capture.ts: a cloned landing option takes the place of the built section of the same id. Landing sample: drop key removed, address and F3 fills split, response flags most_space_o2 true. Every landing text is unchanged (compared section by section, joined).
  - mobile_tracked_lots.content.json: tracked.option_name_o4 "House with a Secondary Suite" (the N names lock needs a name for every pageOptions id); generated file re-emitted.
  - Regenerated: report-presentation.json, report-v2.decl.json, 33 page goldens + props views, the landing sample, 72 report goldens, 5 mobile props goldens (props = reportProps(view), script s5/props.ts), src-sql-ledger.json, consumer-registry.json, Spec 55 target-files block.
- Pins moved (from, to):
  - report-page.logic: SCREEN_ORDER 3 options + coming_soon -> 8 options; BRIEF_IDS - E1, + A2.1 A2.2 A2.3 F3.1 F3.2 F3.3; pending texts 2 -> 3; order lists + o4..o8; summary counts 2/3 -> 7/8; tile units 4 -> 5; D-J values 8 -> 10; empty-summary case proven on a planted table without o5..o8.
  - report-page.ui: pending texts + "Not yet available"; summary links 3 -> 8, heading "3 options" -> "8 options"; units: 4 sent plus one dash (o4).
  - customer-report-read: not_evaluated + o4; flags added; lot.zone.value "R"; top keys + flags. customer-report-compute, report-record logic/infra, admin-report-preview-live: + o4 / + house_with_secondary_suite; admin harness keeps the suite house rows of the house run; unbound-type example -> garden_suite; response keys + flags.
  - admin-report-preview-live B2: the eight "Option N" labels join the digit list as a new kind position (no exception entry); the (c) lock now names them. FOR THE GROUNDER: this widens a fe.05 lock (task-442) on the basis of RR-0661 Q4 "Fixed"; I did not rule it, it is the smallest change that keeps the ruled label.
  - engine-inputs-bind FACT_COLUMNS + 5 shell columns; report-honest-k2b TEXT_RULES + text; report-mobile hidden-all order.
- Files line additions (backlog CLI, dated notes, basis RR-0570): src/lib/surfaces/report/core.ts; docs/specs/01-pipeline/55_source_parcels.md; src/tests/surfaces/engine-inputs-bind.logic.test.ts; src/tests/surfaces/report-honest-k2b.logic.test.ts; src/components/surfaces/web/sampleScene.ts.
- Not run by the commit hook (station only): the phone tests (reportPage.behaviour, reportScreens.golden, trackedScreens.golden, surfaceRenderer.smoke). The mobile props were rebuilt from the binding itself, and mobile typecheck passed by hand (npm --prefix mobile run typecheck). UNVERIFIED until the station.

## Not done
- Commit 4 (heart write path), commit 5 (bindings + heart row), the footer date commit, current-checks, station. Stopped at a commit boundary near the context limit (standing rule 10). Tree clean except the untracked mobile/node_modules link.
- No denial this session. No refusal left open. No ready claim.

## Sessions 14 to 16 (review rounds 2 and 3, close)
- Round 2 (40 findings, grounder Alder-Rule-J7): 4 fixed, 1 task, 9 wontfix. Fixes c4d1813df (test files only: p7#5, p8#3, p8#4) and f1f6e6862 (Spec 135 FE-64 en-CA sentence superseded in place, Spec 136 regenerated: p3#2, MED). Follow-up card task-489 (p6#1: the MB-44 web mount maps the empty favourite to null). Records b383cf1ce; station PASS on b383cf1ce.
- Round 3 (34 findings, grounder Birch-Rule-K3): 8 confirmed (LOW 5, NIT 3; no MED): 1 fixed, 1 task (task-489), 6 wontfix. Fix f4f5949ab (test-only, p8#2: the phone press test checks the cache write is present). No round 4 (test-only skip).
- Station PASS on f4f5949ab: ~/Buildo-scratch/push-station/pass/f4f5949abdae0803db5a2f4b46778b0ab97430fc.pass, committed as STATION.pass.
- Close: the Files line drops the two MF-106 red-evidence paths (orchestrator decision, MORNING-DECISIONS.md item 32). The closing tip's station result is recorded in NEXT.md.
