# Plan grounder ruling: task-271 (PLAN-271-v2), round 1
Grounder: Cairn-Ground-P271
Lane: BL-MCAPP271

Separate plan grounder (Sonnet, operator RR-0385 item 1, MORNING-DECISIONS.md:1917, and item 3, :1919): not the planned lane, not a seat, not the orchestrator. Read-only on every worktree: no file written, no model call, no env file read, no test runner run, no git state change. Board head read 71e04df3b (branch wf2/board; McApp card 1 folded at af9924543). The plan cites board 2c00e2c0e and the card 1 tip a76b3cca6, so every cited line was re-read at 71e04df3b and the moved ones are re-cited.

ROUND 1 (RR-0385 item 3 as built in PLAN_FOLD, scripts/hooks/check-lane-close.mjs:146: CRITICAL, HIGH and MED are folded; LOW and NIT are piled, or folded when the fold is a few words). Context: docs/reports/reviews/task-271/context-r1.md. 13 plan lens outputs (91 ids) and 3 seat reports (26 ids), 117 ids, each ruled once. Severity is ruled here at the start of each CONFIRMED reason, not taken from the lens.

Rulings applied as given:
- RR-0498 item 3 (MD:2593-2594), RR-0501 (:2608), RR-0503 (:2618; put text :2619, Read-as :2620), RR-0505 (:2628; Read-as :2630), RR-0312 (:1216), RR-0454 (:2352 verbatim "4 yes", :2353 ruled "(4) The way to sign up of RR-0312 waits for the buying work").
- RR-0521 (:2702), RR-0523 (:2710: Q2 A at the front door with the walks still possible, Q4 A, Q5 A), RR-0524 (:2714: Q1 B, the boxes on the sign-in page, no Back), RR-0525 (:2718: "3 yes", the four button actions, AccountBinding.tsx, delete-account.tsx).
- RR-0526 (:2722), which settles the plan's one open point.
- RR-0385 (:1915-1926), RR-0511 to RR-0514 (:2654-2668), RR-0392 (:1975), RR-0455 item 3 and RR-0501 (polish, haptics and spring stored for tasks 458 and 459).

Totals: 117 ids, 70 CONFIRMED (14 HIGH, 28 MED, 27 LOW, 1 NIT), 47 REJECTED, 0 CONFLICT. The folds are FOLD-271.json: 36 pairs (A1 to A8, B1 to B28), each old string occurring once in the task file and once in the Implementation Plan section, none touching the plan end marker. Pair names (A1..B28) in the reasons are the order of that file. The Plan line is copied last by the orchestrator after the fold check.

Ruled: plan-compliance-inc-1-2.txt sha256:97b1941427e1 findings:8
Ruled: plan-compliance-mobile-90.txt sha256:ffd8c5411e17 findings:8
Ruled: plan-compliance-mobile-98.txt sha256:f0019fb3edff findings:5
Ruled: plan-compliance-mobile-99-p1.txt sha256:270894f06956 findings:7
Ruled: plan-compliance-mobile-99-p2.txt sha256:efc561833b26 findings:8
Ruled: plan-compliance-ms-1-2.txt sha256:71278824e2e4 findings:8
Ruled: plan-compliance-plan-protocol.txt sha256:12a6bccc185d findings:7
Ruled: plan-compliance-step-132.txt sha256:f2b4feb8c500 findings:8
Ruled: plan-compliance-surface-136.txt sha256:54e17c417607 findings:5
Ruled: plan-engineering-eng-all.txt sha256:63f7988f6f61 findings:8
Ruled: plan-error-paths.txt sha256:e26ad1d63d12 findings:7
Ruled: plan-security.txt sha256:1a4dc2b70c1e findings:5
Ruled: plan-ux.txt sha256:61639211e18b findings:7

Seat: integration docs/reports/reviews/task-271/seat-integration-1.md sha256:53b384bd30d1
Seat: reality-check docs/reports/reviews/task-271/seat-reality-check-1.md sha256:89e0f91d7012
Seat: regression docs/reports/reviews/task-271/seat-regression-1.md sha256:5e33c5d91a94

plan-compliance-inc-1-2#1 CONFIRMED docs/reports/reviews/task-271/context-r1.md:158 "point, for the operator: the ledger row for" HIGH: true, RR-0526 (MD:2722) approves the Account binding file in his own words, so section 8 stops the lane on a settled point. Folded in pairs A1 and A2 (the one fold for every RR-0526 id).
plan-compliance-inc-1-2#2 REJECTED scripts/hooks/check-lane-close.mjs:10 "Files against the diff: every path changed s" Wrong: write_scope is the front matter of the DeepSeek exec brief (exec-brief.js); this lane is held to its Files line by the close check, so no front matter block is owed.
plan-compliance-inc-1-2#3 REJECTED docs/specs/00-architecture/08_agents.md:492 "one grounder re-executes every claim in the" Wrong: this separate plan grounder re-executes the fold and writes FOLD-CHECK.md after it (RR-0423); card 1 grounder is not the grounder of this fold.
plan-compliance-inc-1-2#4 CONFIRMED .cursor/MCBYLAWS-QUEUE.md:116 "OUTPUT panel per task" MED: true, commit 0 put the panel record beside the pre-registration. Folded in B1 (pre-registration alone; the OUTPUT record rides with the work).
plan-compliance-inc-1-2#5 CONFIRMED docs/reports/reviews/task-271/context-r1.md:36 "- RR-0501 MD:2608: card 2 is" LOW: MED overstated; section 1 names RR-0312 and RR-0454 item 4 but not their words, so the overtaking is only implicit. A few words in A3.
plan-compliance-inc-1-2#6 CONFIRMED docs/reports/reviews/task-271/context-r1.md:41 "- RR-0503 MD:2618 and RR-0505 MD:2628:" MED: true, the sentence is the orchestrator Read-as at MD:2620 and :2630, not his words. Re-sourced in A4.
plan-compliance-inc-1-2#7 CONFIRMED docs/reports/reviews/task-271/context-r1.md:146 "Access change: a lead-plan-only account is h" LOW: not a reversal (RR-0503 Q1 A said until card 2 lands) but it is untraced in the notes owed. One sentence in B26 and A4.
plan-compliance-inc-1-2#8 CONFIRMED docs/reports/reviews/task-271/context-r1.md:38 "RR-0523 MD:2711, verbatim:" LOW: true, the record lines are RR-0523 :2710 and RR-0524 :2714 (RR-0525 :2718 is right). Corrected in A5 and A6.
plan-compliance-mobile-90#1 CONFIRMED docs/reports/reviews/task-271/context-r1.md:422 "RR-0526 Docs-only fixes keep round 2; McApp" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-mobile-90#2 CONFIRMED mobile/src/lib/apiClient.ts:61 "errObj?.code === 'REPORT_LIMIT_REACHED') {" LOW: HIGH overstated; no Zod schema is owed (the 403 body is read by the existing hand parse, not a TanStack data response) but the new field is typed-checked as the limit details are. A few words in B28.
plan-compliance-mobile-90#3 REJECTED docs/specs/03-mobile/90_mobile_engineering_protocol.md:89 "Offline Resilience Test:" Wrong: Spec 90 section 10 and Spec 98 section 3.2 gate a production release, not this card; plan sections 6 and 7 name the launch gate and the auth.yaml line (card 313 FP27 precedent).
plan-compliance-mobile-90#4 REJECTED docs/reports/reviews/task-271/context-r1.md:343 "RR-0454 No switch on exact match; task 14 af" Wrong: RR-0454 (4) rules that the way to sign up of RR-0312 waits for the buying work, so the no-plan page has none; A3 states the supersession.
plan-compliance-mobile-90#5 REJECTED scripts/lib/exec-brief.js:27 "const WRITE_SCOPE_KEY_RE = /^write_scope:" Wrong: write_scope belongs to the exec brief; the Files line with its conditional note is the scope the close check reads.
plan-compliance-mobile-90#6 REJECTED docs/specs/03-mobile/90_mobile_engineering_protocol.md:19 "The app must natively support System Dark M" Wrong: the MaxBLD pages draw the one shared shelf palette (PARCEL_SHELF_HEX) through the page table rows; AccountBinding adds no colour of its own.
plan-compliance-mobile-90#7 REJECTED docs/specs/03-mobile/90_mobile_engineering_protocol.md:114 "on major interactions." Wrong: polish, haptics and the spring are stored for the last increment (RR-0501, tasks 458 and 459; RR-0455 item 3) and section 9 names them.
plan-compliance-mobile-90#8 REJECTED docs/specs/03-mobile/90_mobile_engineering_protocol.md:110 "Standard mobile expectation. Use" Wrong: pull to refresh is named by neither the card nor a ruling (DoD 8: nothing added); the failed notice has Try again.
plan-compliance-mobile-98#1 REJECTED docs/specs/03-mobile/98_mobile_testing_protocol.md:16 "Target: Pixel 8 (API 34+)." Wrong: Spec 98 section 2 is the Windows and Android boot routine; the walks are the operator RR-0523 phone walks on the iPhone, and no ruling asks for an Android walk.
plan-compliance-mobile-98#2 CONFIRMED docs/reports/reviews/task-271/context-r1.md:682 "RR-0526 Docs-only fixes keep round 2;" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-mobile-98#3 REJECTED docs/reports/reviews/task-271/context-r1.md:683 "- RR-0312 No plan: an error page with a way" Wrong: RR-0454 (4) is the operator own ruling on the sign-up way, not four unrelated words; A3 records it.
plan-compliance-mobile-98#4 REJECTED docs/specs/03-mobile/98_mobile_testing_protocol.md:97 "account_deleted_at = NOT NULL" Wrong: RR-0525 names Keep my account among the four approved actions and Spec 97 section 3.2 is the 30-day reactivation; the lead modal is unchanged.
plan-compliance-mobile-98#5 REJECTED docs/specs/03-mobile/98_mobile_testing_protocol.md:58 "must pass cleanly before any production rele" Wrong: Spec 98 section 3.2 gates a production release; the plan names the launch gate for auth.yaml (sections 6 and 7), as card 313 did.
plan-compliance-mobile-99-p1#1 CONFIRMED docs/specs/03-mobile/99_mobile_state_architecture.md:241 "['parcel-entitlement']" MED: HIGH overstated; the section 4 row and the section 5.3 note say the plan is the server 403, which RR-0523 Q2 A changes; the superseded sentences are named in B24.
plan-compliance-mobile-99-p1#2 CONFIRMED docs/reports/policy/policy-ledger.json:18 "mobile/src/components/surfaces/OpeningBindin" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-mobile-99-p1#3 CONFIRMED docs/specs/03-mobile/99_mobile_state_architecture.md:129 "timestamptz | — | Server | DELETE intent end" MED: true, the section 3 row names the lead AuthGate as the reader; the MaxBLD gate becomes one. Folded in B24.
plan-compliance-mobile-99-p1#4 CONFIRMED docs/specs/03-mobile/99_mobile_state_architecture.md:467 "> Dated note 2026-11-26 (task-313, McApp car" MED: not a reversal (RR-0503 Q1 A said until card 2) but untraced; both rulings are quoted in A4 and B26.
plan-compliance-mobile-99-p1#5 CONFIRMED docs/reports/reviews/task-271/context-r1.md:421 "RR-0525 McApp card 2: four new button action" LOW: MED overstated; the mock link is in the ruling record (MD:2714, :2718) but not in the plan. Added in A7.
plan-compliance-mobile-99-p1#6 REJECTED scripts/lib/exec-glob.js:5 "A minimal, PURE glob matcher for" Wrong: write_scope is the exec brief front matter; the close check reads the Files line.
plan-compliance-mobile-99-p1#7 CONFIRMED docs/specs/03-mobile/99_mobile_state_architecture.md:283 "invalidate the relevant query so the next re" LOW: the two writes are bridge calls with their own refetch and the hook shape is the builder; section B3 onSettled covers optimistic patches.
plan-compliance-mobile-99-p2#1 CONFIRMED docs/specs/03-mobile/99_mobile_state_architecture.md:792 "Authorized amendment process:" MED: HIGH overstated; section 10 asks for a WF1 amendment with adversarial review; as card 313 did, this plan review is that review, said in B24.
plan-compliance-mobile-99-p2#2 CONFIRMED scripts/analysis/policy-checks/chk3-nothing-new.mjs:23 "matchAny(config.chk3_component_globs, c.path" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-mobile-99-p2#3 REJECTED mobile/src/lib/queryTelemetry.ts:35 "export function logQueryInvalidate(key: stri" Wrong: logQueryInvalidate exists here and other writes call it; Spec 99 section 9.21 is a skipped spec lint, not this card.
plan-compliance-mobile-99-p2#4 CONFIRMED .cursor/MCFRONTEND-QUEUE.md:396 "Status: WAITS · since 2026-11-11 · expires 2" MED: true, the MF-52 queue row is WAITS with an expired date and waits on MF-47 and MF-51; the row edit now says its new status and notes. Folded in B26.
plan-compliance-mobile-99-p2#5 CONFIRMED docs/reports/reviews/task-271/context-r1.md:681 "RR-0525 McApp card 2: four new button" LOW: duplicate of mobile-99-p1#5; A7.
plan-compliance-mobile-99-p2#6 REJECTED scripts/lib/exec-claims.js:7 "<ledger_dir>/active-claims.lock" Wrong: duplicate of inc-1-2#2; write_scope is the exec brief block, not owed here.
plan-compliance-mobile-99-p2#7 CONFIRMED docs/reports/reviews/task-271/context-r1.md:74 "Commit 0: pre-registration and the panel rec" MED: duplicate of inc-1-2#4; B1.
plan-compliance-mobile-99-p2#8 CONFIRMED docs/reports/reviews/task-271/context-r1.md:396 "RR-0503 card 313 front door: no-plan user re" MED: duplicate of inc-1-2#6; A4.
plan-compliance-ms-1-2#1 CONFIRMED scripts/analysis/policy-checks/lib.mjs:64 "r.quote.trim().length < 12) bad.push(" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-ms-1-2#2 REJECTED docs/reports/reviews/task-271/context-r1.md:671 "RR-0454 No switch on exact match; task" Wrong: duplicate of mobile-90#4; RR-0454 (4) rules the sign-up way waits, and A3 records it.
plan-compliance-ms-1-2#3 REJECTED scripts/lib/exec-brief.js:77 "line ends the write_scope list (a new key, a" Wrong: duplicate of inc-1-2#2.
plan-compliance-ms-1-2#4 REJECTED scripts/analysis/rule-lists.mjs:194 "export function lensSet({ type, files }) {" Wrong: the lens set is chosen by the launch script from the Files line (lensSet) and the plan does not name it (card 313 plan-protocol#3).
plan-compliance-ms-1-2#5 CONFIRMED .cursor/MCBYLAWS-QUEUE.md:232 "expected moves, committed alone | M-321 | pr" MED: duplicate of inc-1-2#4; B1.
plan-compliance-ms-1-2#6 CONFIRMED docs/reports/reviews/task-271/context-r1.md:40 "RR-0525 MD:2718, verbatim:" LOW: duplicate of mobile-99-p1#5; A7.
plan-compliance-ms-1-2#7 REJECTED scripts/hooks/check-lane-close.mjs:756 "FOLD-CHECK.md is missing in ${dirNote} (the" Wrong: duplicate of inc-1-2#3; this grounder is separate from the lane and writes the fold check.
plan-compliance-ms-1-2#8 CONFIRMED docs/reports/reviews/task-271/context-r1.md:39 "RR-0524 MD:2715, verbatim:" LOW: duplicate of inc-1-2#8; A5 and A6.
plan-compliance-plan-protocol#1 REJECTED docs/reports/reviews/task-271/context-r1.md:497 "- RR-0312 No plan: an error page with" Wrong: RR-0454 (4) is the ruling that the way to sign up of RR-0312 waits, so the plan reads it right; a few words record it in A3 (see inc-1-2#5).
plan-compliance-plan-protocol#2 CONFIRMED docs/reports/policy/policy-config.json:2 "chk3_component_globs and chk3_binding_source" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-plan-protocol#3 REJECTED scripts/hooks/check-lane-close.mjs:753 "task-419: the grounder's fold check (docs/re" Wrong: duplicate of inc-1-2#3; the fold check is written by this grounder.
plan-compliance-plan-protocol#4 REJECTED scripts/analysis/rule-lists.mjs:195 "const code = ['build', 'fix'].includes(Strin" Wrong: duplicate of ms#4; lensSet picks the lenses.
plan-compliance-plan-protocol#5 CONFIRMED .cursor/MCBYLAWS-QUEUE.md:109 "with the tests in it" MED: HIGH overstated; duplicate of inc-1-2#4; B1.
plan-compliance-plan-protocol#6 CONFIRMED docs/reports/reviews/task-271/context-r1.md:74 "Commit 0: pre-registration and the pan" MED: HIGH overstated; duplicate of inc-1-2#4; B1 splits the pre-registration from the panel records.
plan-compliance-plan-protocol#7 REJECTED docs/specs/00-architecture/08_agents.md:144 "The brief file opens with a front-matter blo" Wrong: duplicate of inc-1-2#2.
plan-compliance-step-132#1 CONFIRMED scripts/analysis/policy-checks/chk3-nothing-new.mjs:4 "chk3_component_globs; a rename or copy is no" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-step-132#2 REJECTED scripts/hooks/check-lane-close.mjs:538 "Files against the diff" Wrong: duplicate of inc-1-2#2.
plan-compliance-step-132#3 CONFIRMED docs/reports/reviews/task-271/context-r1.md:147 "No way to sign up from the no-plan page (RR-" LOW: MED overstated; duplicate of inc-1-2#5; the supersession is recorded in A3.
plan-compliance-step-132#4 REJECTED docs/specs/00-architecture/08_agents.md:492 "one grounder re-executes every claim i" Wrong: duplicate of inc-1-2#3.
plan-compliance-step-132#5 REJECTED docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md:207 "### 3.2 30-Day Recovery Window" Wrong: RR-0525 approves Keep my account and Delete account (the put text names the four actions); Spec 97 section 3 is the rule behind them.
plan-compliance-step-132#6 CONFIRMED docs/reports/reviews/task-271/context-r1.md:93 "M6. Delete page: new route mobile/app/(app)/" LOW: the Delete page mock was shown with the put text (MD:2718); its link is added in A7.
plan-compliance-step-132#7 CONFIRMED docs/reports/reviews/task-271/context-r1.md:74 "Commit 0: pre-registration and t" LOW: duplicate of inc-1-2#4; B1.
plan-compliance-step-132#8 REJECTED scripts/analysis/rule-lists.mjs:194 "export function lensSet({ type, files" Wrong: duplicate of ms#4; lensSet picks the lenses and the plan does not name them.
plan-compliance-surface-136#1 CONFIRMED docs/reports/policy/policy-ledger.json:24 "mobile/src/components/parcel/MaxbldAppGate.t" HIGH: duplicate of inc-1-2#1; folded once in A1 and A2.
plan-compliance-surface-136#2 CONFIRMED docs/specs/03-mobile/96_mobile_subscription.md:274 "must not be shown any app content. Add this" MED: true, Spec 96 section 10 step 2 says a cancelled_pending_deletion account is shown no app content, and the gate admitted that status when the date is not served. The no-plan page is chosen over a forced sign-out (which loops on the next sign-in), by RR-0505 and Spec 96; B5.
plan-compliance-surface-136#3 REJECTED tests/e2e/scenarios.json:177 "mctest-deleted@mctest.test" Wrong: the persona rows exist with owner MF-52; the walks are the operator RR-0523 proof step, not new catalogue cases (DoD 8: nothing added).
plan-compliance-surface-136#4 REJECTED docs/specs/02-web-admin/136_mcfrontend_handbook.md:175 "Scratch mocks are design inputs only." Wrong: the lines asserted are the operator-approved copy (RR-0525), not the scratch file; no file is copied into the repo.
plan-compliance-surface-136#5 REJECTED docs/specs/02-web-admin/136_mcfrontend_handbook.md:202 "Accessibility. The a11y check category is" Wrong: fe.57 marks the 44 px check prose-only (its lock is owed), so goldens carry no C-9m check yet; the 44 px work is in B14.
plan-engineering-eng-all#1 REJECTED docs/specs/00_engineering_standards.md:24 "Micro-animations & Haptics:" Wrong: haptics and spring are stored for tasks 458 and 459 by RR-0501 and RR-0455 item 3; card 313 grounder ruled the same (eng-all#5).
plan-engineering-eng-all#2 REJECTED docs/specs/00_engineering_standards.md:224 "Frontend WFs must NOT modify files in" Wrong: section 10.2 guards the data pipeline; scripts/surfaces is the surface standard home earlier cards edited under Spec 126 and 136 (card 313 eng-all#1).
plan-engineering-eng-all#3 REJECTED docs/specs/00_engineering_standards.md:292 "Any numeric threshold that crosses spec ↔ SQ" Wrong: the 30 days is already a typed literal in two routes and Spec 97 section 3, with no _contracts.json key; a key would edit routes this card only calls; B2 records the constant and T1 pins it.
plan-engineering-eng-all#4 REJECTED docs/specs/00_engineering_standards.md:89 "API routes must return a consistent envelope" Wrong: the 403 is the envelope (data null, error, meta) like user-profile/route.ts:91-102; types.ts must stay untouched (the spec-notes test compares it to the descriptor).
plan-engineering-eng-all#5 REJECTED docs/specs/00_engineering_standards.md:231 "Avoid returning database column names direct" Wrong: account_deleted_at is the name apiClient.ts:56 and the lead 403 already use; a renamed field would break AccountDeletedError reuse.
plan-engineering-eng-all#6 CONFIRMED docs/specs/00_engineering_standards.md:14 "All interactive elements (buttons, links, t" MED: true, the moved Sign up links are text links with no minimum height; the page rows are the shared vendored buttons. Folded in B14.
plan-engineering-eng-all#7 REJECTED src/features/leads/api/error-mapping.ts:82 "logError('[api/internal-error]', cause, cont" Wrong: the existing catch calls internalError, which calls logError; B2 names it.
plan-engineering-eng-all#8 REJECTED docs/specs/00_engineering_standards.md:448 "new user-facing feature MUST be wrapped in a" Wrong: the whole MaxBLD app ships only at the launch gate (RR-0501), and a flag would be new infrastructure (RR-0392, MD:1975).
plan-error-paths#1 CONFIRMED mobile/src/components/parcel/MaxbldAppGate.tsx:64 "const tryAgain = useCallback(() => {" MED: true, a failed re-read would show as the still-no-plan line. Folded in B6 and B7 (checkFailed answers error).
plan-error-paths#2 CONFIRMED src/app/api/user-profile/delete/route.ts:56 "Idempotency: already deleted → 200" MED: true, a lost response after the server committed the delete leaves a deleted account on an error page. Folded in B13 (refetch; the 403 draws the Keep page).
plan-error-paths#3 REJECTED src/app/api/user-profile/reactivate/route.ts:101 "= await deriveEffectiveStripeStatusByProduct" Wrong: reactivate restores a paying customer live Stripe status; only the seeded user, with no Stripe customer, ends expired; B22 says so.
plan-error-paths#4 CONFIRMED src/app/api/user-profile/reactivate/route.ts:56 "code: 'NOT_DELETED', message: 'Account is no" MED: true in part: the second press after a lost response is 400 NOT_DELETED, not a double post; the read must decide. Folded in B8.
plan-error-paths#5 CONFIRMED mobile/src/lib/apiClient.ts:56 "String(errObj.account_deleted_at ?? '')," LOW: the server always serves the date with this 403 and MaxBLD does not call the lead route that lacks it.
plan-error-paths#6 REJECTED mobile/src/lib/appShell.ts:69 "if (input.read.status === 'error') return 'e" Wrong: with no data a read that throws is status error and the gate answers error, never enter; the case is kept in T2 (B16).
plan-error-paths#7 CONFIRMED src/lib/entitlements/index.ts:656 "report limits unreadable, counts shown as nu" MED: duplicate of rc#3; folded once in B10 (plan_only).
plan-security#1 REJECTED docs/reports/reviews/task-271/context-r1.md:419 "RR-0523 McApp card 2: no-plan page at the fr" Wrong: RR-0523 Q4 A rules two buttons and the 30-day kind; a fresh credential is a new control the operator did not ask for.
plan-security#2 REJECTED docs/reports/reviews/task-271/context-r1.md:144 "Other sessions are not revoked at delete (de" Wrong: delete and reactivate are called, not changed (section 6); revoking sessions edits the delete route, outside the card.
plan-security#3 REJECTED src/lib/parcels/tool-gate.ts:15 "ACTIVE_SUBSCRIPTION_STATUSES.has(ctx.subscri" Wrong: delete marks every entitlement row, so the parcel gate refuses the account on every parcel route (section 6); moving the check is outside the card.
plan-security#4 CONFIRMED src/app/api/parcels/entitlement/route.ts:36 "getCurrentUserContext(request, pool, { needs" LOW: true, T1 had no case that the read binds the session uid. A few words in B15.
plan-security#5 CONFIRMED src/app/api/parcels/entitlement/route.ts:47 "withRateLimit(request, {" LOW: true, a profile read before the limiter is unmetered; S1 now follows the limiter (B2).
plan-ux#1 REJECTED src/app/api/user-profile/reactivate/route.ts:7 "real live status back; any product still stu" Wrong: reactivate gives a paying customer the live status back within the paid period; only the seeded user ends expired.
plan-ux#2 REJECTED docs/reports/reviews/task-271/context-r1.md:147 "No way to sign up from the no-plan pag" Wrong: RR-0454 (4) rules the way to sign up waits for the buying work and RR-0454 (3) says the plan is managed on the web for now; no address is added.
plan-ux#3 REJECTED docs/reports/reviews/task-271/context-r1.md:161 "- From the login mock, left out (fe.48, and" Wrong: no reset flow exists on the phone and RR-0524 asks for fewer pages and buttons; the mock Forgot password is left out by fe.48 and section 9 owes a card.
plan-ux#4 REJECTED docs/reports/reviews/task-271/context-r1.md:149 "- A lapsed plan reads" Wrong: the line is the operator-approved no-plan wording (RR-0525); the Account page for a lapsed plan no longer says no active plan (B10, B23).
plan-ux#5 CONFIRMED docs/reports/reviews/task-271/context-r1.md:150 "After day 30 and before the purge, Keep fail" LOW: true, in the window after day 30 and before the purge Keep fails; bounded by the purge lag and stated in section 6; a Keep-less state is new scope.
plan-ux#6 REJECTED docs/reports/reviews/task-271/context-r1.md:164 "Account scheduled for deletion" Wrong: section 9 leaves that page out on purpose and RR-0523 Q4 A rules a second screen with two buttons; the Keep page confirms at the next sign-in.
plan-ux#7 CONFIRMED mobile/app/(auth)/sign-in.tsx:320 "Google sign-in returned no token. Try again." LOW: MED overstated; the one error line sits above the provider buttons, but the Google line names Google and the order is the mock.
in#1 CONFIRMED src/tests/parcels-entitlement.infra.test.ts:63 "unexpected query: ${text}" HIGH: true, db() throws on an unknown query and :181 locks no profile read, and parcel-routes.security.test.ts breaks the same way. Folded in B15 and B27.
in#2 CONFIRMED mobile/src/lib/apiClient.ts:54 "errObj?.code === 'ACCOUNT_DELETED') {" HIGH: true, err() nests extras under details while apiClient reads them flat (:54-57). Folded in B2.
in#3 CONFIRMED mobile/__tests__/maxbldAppGate.behaviour.test.tsx:33 "let mockEnt: Ent = { data: undefined, status" MED: true, the gate test mocks give no error, accessToken, query client or fetch. Folded in B4 and B18.
in#4 CONFIRMED scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json:6 "(the two monthly allowances) and" LOW: true, the descriptor cites and data_story go stale; a few words in B3.
in#5 CONFIRMED scripts/surfaces/_schema/static-page.json:1490 "mobile_parcel_opening" MED: true, rows 1 and 2 of the Opening are unconditional; the decision is stated in B9.
in#6 CONFIRMED mobile/src/components/surfaces/OpeningBinding.tsx:29 "export type OpeningSituation = { kind: (type" MED: true, four flags map to three states plus an overlay; the table is in B9.
in#7 CONFIRMED scripts/surfaces/_schema/auth-class-parity-exceptions.json:65 "R-18 P-1 SURFACE mobile_parcel_account: decl" LOW: the entry is re-read by the S-parity arm when it moves; the Files line already says it is edited only if a check moves.
in#8 CONFIRMED mobile/maestro/sign-up.yaml:32 "(which routes existing users into the email" LOW: true, sign-up.yaml:32 and three Spec 93 places name Continue with Email. Folded in B25 and B26.
in#9 CONFIRMED mobile/src/components/surfaces/PageTableBinding.tsx:65 "button = (id: string, b: ButtonRow): PageNod" LOW: true, one builder serves both button paths; B17 names it. screen-checks.mjs reads only flags, values, vars and content keys, so it needs no edit.
rc#1 CONFIRMED src/tests/parcels-entitlement.infra.test.ts:181 "poolQuery.mock.calls.some((c) => /user_profi" MED: duplicate of in#1; B15.
rc#2 CONFIRMED src/app/api/user-profile/reactivate/route.ts:63 "daysElapsed >= 30) {" MED: true, the 30 in the page text is a typed constant like the routes; recorded in B2 and pinned in B20. Serving a new field would add scope (DoD 8).
rc#3 CONFIRMED src/lib/entitlements/index.ts:650 "ACTIVE_SUBSCRIPTION_STATUSES.has(row.status)" MED: true, counts are null for a lapsed plan and for unreadable limits. The flags are defined in B10 with a plan_only state.
rc#4 CONFIRMED src/app/api/parcels/entitlement/route.ts:52 "if (!rateLimit.allowed) return rateLimited(r" LOW: duplicate of rg#1; S1 follows the limiter (B2).
rc#5 CONFIRMED scripts/mctest/seed-personas.mjs:144 "ON CONFLICT (user_id) DO NOTHING" LOW: true, the seed never clears account_deleted_at; the walk now says do not stop between Delete and Keep (B22).
rc#6 CONFIRMED tests/e2e/scenarios.json:183 "refused_or_reactivate_offer" LOW: the catalogue expects are server truths and stay; the access change is phone only.
rc#7 CONFIRMED docs/reports/reviews/task-271/context-r1.md:131 "THE PHONE WALKS (RR-0523" NIT: the device is named in the close-out.
rg#1 CONFIRMED src/tests/parcels-entitlement.infra.test.ts:84 "limited -> 429 on the parcels-entitlement:{u" HIGH: true, the 429 and settings-500 locks (:84, :101) turn red with a read before the limiter; S1 moves after the limiter (B2).
rg#2 CONFIRMED src/tests/parcel-tool-meter.logic.test.ts:340 "['401', '429', '500']);" HIGH: true, parcel-tool-meter.logic.test.ts:340 pins the classes without 403. Folded in B3 and B27.
rg#3 CONFIRMED mobile/src/lib/appShell.ts:62 "The plan is not checked here: the server 403" HIGH: true, the gate comment, the gate header and the stable-gate test change; the amended texts are named in B6.
rg#4 CONFIRMED src/tests/surfaces/nav-by-route.logic.test.ts:314 "owed: MF-49 (A1: the email form becomes a ro" MED: true, the lock why text promised an A1 route; the MF-75 row note is in B26.
rg#5 CONFIRMED docs/specs/03-mobile/93_mobile_auth.md:463 "/(auth)/sign-in?method=email" MED: true, Spec 93 draws Continue with Email at :94, :225 and :463. Folded in B25.
rg#6 CONFIRMED docs/specs/03-mobile/96_mobile_subscription.md:274 "must not be shown any app content. Add" MED: duplicate of surface-136#2; B5.
rg#7 CONFIRMED mobile/app/(auth)/sign-in.tsx:568 "Preserve email + password — user may have hi" MED: true, the password now survives a Sign up round trip (as the old Back kept it); T9 locks it in B19.
rg#8 CONFIRMED mobile/app/(auth)/sign-in.tsx:359 "Enter your email and password.');" LOW: duplicate of ux#7.
rg#9 CONFIRMED mobile/maestro/sign-up.yaml:32 "(which routes existing users into the" LOW: duplicate of in#8; B26.
rg#10 CONFIRMED mobile/src/components/surfaces/PageTableBinding.tsx:69 "onPress: { action: b.action } }," LOW: true, the closed action list needs a content pin; B17.

Plan: task-271 sha256:7f18540dc3f4
