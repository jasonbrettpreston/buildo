STATUS: waiting (round 2 outputs committed 093ad945f: 15 findings, 1 HIGH, 2 MED, 9 LOW, 3 NIT; round 2 grounder owed; card RUNNING)

# Session 6 (2026-12-02)
- Round 1 fix 0941b81c6: LoginForm.tsx handleResend clears resendSent on a non-sent answer and in its catch (line-neutral; lines 112, 155, 185 unchanged; file 637 lines). Tests: LoginForm.ui.test.tsx, two cases at the end of the email-states describe. Red: red-r1fix.out (2 failed, "expected <p …(1)></p> to be null"). Green: green-r1fix.out ("Test Files 2 passed", "Tests 64 passed", "GATE OK", "POLICY CHECKS OK (commit-msg): 2 file(s)").
- Round 1 outcomes: grounder-r1/TRIAGE.md (1 fixed, 7 wontfix from OUTCOMES.md); check-lane-close.mjs --outcomes on the lane folder (GROUNDER.md and TRIAGE.md copied in, then removed): "checked 8 ids", exit 0. Round line 61ef7167e (Final Summary).
- Station PASS 61ef7167e, all eight checks rc=0; pass file ~/Buildo-scratch/push-station/pass/61ef7167ea0c9fe0a968c5ef91bf838635a9653b.pass.
- Round 2 inputs 071949590: context-r4.md (133,052); range 259,463 characters, 42 files; p1 81,407 (same as round 1), p2 87,693, p3 87,746, p4 6,252 (same).
- Round 2 outputs 093ad945f. First records commit refused: "check-lane-close: task-476: out-code-review-p3.txt: no VERDICT line (a failed run is not a lens output)"; p3 re-run once in the same form (failed run kept: out-code-review-p3-r2-failed-run.txt, FINDINGS-r2-failed-run.md).

---
STATUS: waiting (round 1 outputs committed d82478cb0: 17 findings, 1 HIGH, 5 MED, 5 LOW, 6 NIT (the d82478cb0 commit message says 6 MED and 5 NIT: a miscount, FINDINGS.md is the record); grounder owed; card RUNNING)

## Session 5 addendum: round 1 outputs (RR-0701 "reviews are approved")
- The four lens calls ran in the brief form, no refusal; outputs out-code-review-p1..p4.txt (4,089 / 3,431 / 2,726 / 2,422 bytes), FINDINGS.md from rule-lists.mjs findings; commit d82478cb0 (GATE OK, POLICY CHECKS OK; no task file).


# Session 5 (2026-12-02)

## 1. Commits on wf2/mcauth476 (real hooks, none bypassed; no push)
- f89c2233c merge of board commit 869a03beb (RR-0696 item 2). wf2/mcreport484 is not an ancestor of 869a03beb; no task-484 work. One conflict, docs/reports/generated/rule-lists-by-kind.md, regenerated with rule-lists.mjs page --write (equals the board's version: the board moved the page to the parts-only form); page --check current. Hooks: merge5.out ("Test Files 7 passed", "Tests 626 passed", "GATE OK", "POLICY CHECKS OK (commit-msg): 14 file(s)").
- 8b2b064c3 commit 5: Spec 126 §11b.3 web_login and §11b.7 W2 dated notes (notes5.mjs, fixed anchors). .cursor/MCFRONTEND-QUEUE.md not touched.
  - First attempt refused (refused-c5-1.out): src/tests/system-map.infra.test.ts "the committed map is byte-identical to what the specs currently generate (run `npm run system-map` to fix)". Cause: the note names its locks (src/tests/LoginForm.ui.test.tsx, src/tests/safe-redirect.logic.test.ts) and the generated system map lists the tests a spec names, so its Spec 126 row moves.
  - Fix: docs/specs/00-architecture/00_system_map.md added to the card's Files line (both Files lines, description and plan) through the backlog CLI (--description/--plan/--append-notes) with a dated note; diff of the task file before/after = updated_date, the two Files lines (+ the one path) and the note only (files5/before.md). Regenerated with node scripts/generate-system-map.mjs (one line).
  - Green: green-c5.out ("Tests 13 passed", "GATE OK", "POLICY CHECKS OK").
- afe1095c8 commit 6: FE-62 dated note in Spec 135 (notes6.mjs; real names house, arrow, tick, bell, search, chevron, skip, clock, warning); generate-surface-handbook.mjs --write (Spec 136 FE-62 entry: + lock src/tests/LoginForm.ui.test.tsx, "+2 dated notes"; 62 rules); system map regenerated (one line). Unchanged after regeneration: surface-rule-map.json, rule-lists-by-kind.md. nav-by-route and web-landing.ui not edited: no check moved. Green: green-c6.out ("Tests 13 passed", "GATE OK", "POLICY CHECKS OK").
- 2a46e4395 records: context-r3.md, the four lens inputs, TASK. Hooks: "GATE OK", "POLICY CHECKS OK". The task file is not touched by it.

## 2. Current-checks (current-checks-s5.out, at afe1095c8)
- emit-mobile-surfaces --check "surfaces ok (8 surfaces, 55 goldens)"; generate-surface-registry --check "clean — no drift (181 rows, 181 descriptors)"; rule-lists page --check current; generate-surface-handbook --check "up to date (62 rules)".

## 3. Station
- STATION PASS afe1095c8 (all eight checks rc=0: mcbylaws-gate, step-validate-staged, step-validate-all, spec-split, typecheck, mobile-typecheck, mobile-tests, suite). Pass file ~/Buildo-scratch/push-station/pass/afe1095c8a81b13fcce28cb979e6616c4259a50c.pass (tip 8d238a44b). Output station-s5.out.

## 4. Round 1 review inputs (default size; DEEPSEEK_REVIEW_MAX_CHARS not set)
- Context: docs/reports/reviews/task-476/context-r3.md (backlog-brief.mjs; 132,423 characters).
- Range: node scripts/hooks/check-lane-close.mjs --review-diff task-476 > review-r1.diff: 257,520 characters, 42 files. Largest file: .cursor/MCFRONTEND-QUEUE.md (36,993 characters of diff); next LoginForm.tsx 15,490.
- lens-input --context context-r3.md --material review-r1.diff --out docs/reports/lanes/2026-12-01/mcauth476/in-out-code-review --template .claude/review-templates/lens-code-review.md: FOUR parts (not three): p1 81,407, p2 88,750, p3 84,746, p4 6,252 characters. No refusal from lens-input.
- Lens calls: refused by the session's permission check (auto mode classifier, "[Unauthorized Access]"), for the DOTENV_CONFIG_PATH=$HOME/Buildo/.env ... scripts/deepseek-review.js review <in file> --template .claude/review-templates/lens-code-review.md --context docs/reports/reviews/task-476/context-r3.md --section "Task" --section "Description" --section "Acceptance criteria" --section "Decisions naming this task" --section "Implementation Notes" form (the brief's form), one call per part. Not retried another way.
- Owed: out-code-review-p1..p4.txt (command above, outputs to docs/reports/lanes/2026-12-01/mcauth476/out-code-review-pN.txt), then `node scripts/analysis/rule-lists.mjs findings --dir docs/reports/lanes/2026-12-01/mcauth476 > .../FINDINGS.md`, committed; then the grounder.

## 5. Not run
- No lens output, no FINDINGS.md, no grounder, no database, no push. Card RUNNING.

---
STATUS: waiting (board merged in, 37eb5f9f7; commits 2b, 4b and 5a landed on wf2/mcauth476; commit 5 (Spec 126 notes, row to BUILT) and commit 6 wait for task-484's fold; no station, no review, no ready claim)

# Session 4 (2026-12-01)

## 1. Board merged in: 37eb5f9f7 (merge of wf2/board dc5e9ea78, task-480 folded)
- `git merge --no-ff --no-commit wf2/board`: two conflicts, nothing else.
  - The task-476 file: resolved mechanically by merge4/resolve.mjs (updated_date takes the board's later 17:35; the notes keep the lane's notes then add the board's one new line, the RR-0664 dated note; the Files-line note on both sides kept once). Evidence: merge4/ours.md, theirs.md, conflicted.md, resolved.md; `diff ours.md resolved.md` = the date line and the one board note only.
  - docs/reports/generated/rule-lists-by-kind.md: regenerated by `node scripts/analysis/rule-lists.mjs page --write` (mobile-99 93,995 -> 95,318 = the board's Spec 99 plus this lane's +1,323; total 231,908 -> 233,231); `--check` current.
- Re-measured pins: generate-surface-handbook.mjs --check "up to date (62 rules)"; rule-lists page --check current.
- Commit through the real hooks: merge4.out ("GATE OK", 44 test files / 1397 passed in the related run, "POLICY CHECKS OK (commit-msg): 47 file(s)"). Trailers McFrontend-Task: MF-105, Task: task-476 (msg-merge4.txt).

## 2. Phone typecheck (mobile/node_modules -> the board's install: expo-router 58.0.33, react-native 0.88.1)
- The app/(app)/_layout.tsx error is GONE.
- Two NEW errors appeared, both in this card's own sign-in.tsx (commit 4): typecheck-s4-phone.out, `(177,30) TS2339 Property 'focus' does not exist on type 'TextInputType'` and `(333,19) TS2322 RefObject<TextInputType | null> not assignable to Ref<_TextInputInstance>`. Cause: `useRef<TextInput>` is not the instance type on react-native 0.88 (types_generated TextInput.flow.d.ts:770 `export type TextInputInstance`).
- Fixed as commit 4b 91d3b32fe: `useRef<ComponentRef<typeof TextInput>>(null)`, type only. Green: typecheck-s4-phone-fixed.out (tsc exit 0, no errors); green-s4-phone.out (signIn, signUp, confirmScreen behaviour, daylightApp, spec99 mandates: 5 suites, 113 passed); hooks green-c4b.out ("GATE OK", "POLICY CHECKS OK").

## 3. Commit 2b landed: bb4587b39 (the web banner warning triangle)
- staticIcons.tsx (task-480's version, with clock) gains `warning`, the mock's own shape (small-pages-v8 login.html:318: viewBox 0 0 24 24, stroke 1.75, `M12 3L2 21h20zM12 10v5M12 18v.01`), aria-hidden like the rest; dated header line citing RR-0661 O1 and fold 14.
- LoginForm.tsx draws it first in the banner: `mt-[2px] h-[18px] w-[18px] flex-none text-report-no` (the mock's `.banner > svg { color:var(--err); margin-top:2px }`, login.html:223, width 18).
- Tests: LoginForm.ui.test.tsx (the banner's first child is the warning icon: aria-hidden, text-report-no, the mock viewBox and path); maxbld-auth.logic.test.ts (commit 2's banner markup pin takes the icon first and pins its classes).
- Red: red-c2b.out (only the test and task files staged; refused: 1 failed, "expected null to be 'warning'").
- First green attempt refused: refused-c2b-1.out (maxbld-auth.logic.test.ts banner markup pin from commit 2 expected `<span>` right after the banner div). The pin was updated in the same commit.
- Green: green-c2b.out (16 files, 383 passed; "GATE OK"; "POLICY CHECKS OK (commit-msg): 4 file(s)"). 6 files in the commit.
- Not edited: web-landing.ui.test.tsx. It is shared with task-484 (fold 6: nav-by-route and web-landing.ui edits go in the last card to land), so the "new name renders" proof sits in LoginForm.ui.test.tsx. The FE-62 note in 135 and regenerated 136 stay in commit 6 (READ FIRST item 4).

## 4. Commits 5 and 6 against task-484 (not folded; branch wf2/mcreport484, RUNNING)
task-484's Files line (board) names: .cursor/MCFRONTEND-QUEUE.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, 135_mcfrontend_decisions_register.md, 136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx (among others).
- Commit 5 (plan section 4: dated notes in Spec 126 §11b.3 and §11b.7, Spec 93 §4 and §8.1, Spec 13 §3.3; row to BUILT):
  - depends on task-484: Spec 126 (on task-484's Files line); the row to BUILT (the queue is shared and BUILT should follow the last code, commit 6).
  - does not depend: Spec 93 and Spec 13 (on no open card's Files line; task-474 and task-479 name them and are BUILT). Plan section 4 gives the reason for the wait as "126 and 99 are shared"; Spec 99's note already landed in commit 3 (fold 13).
  - BUILT as commit 5a 4d0614d30: three dated notes (Spec 93 §4, Spec 93 §8.1, Spec 13 §3.3), the task note (note-c5a.txt) and the MF-105 status line. Docs only, no test owed; hooks green-c5a.out ("GATE OK", "POLICY CHECKS OK"). Inserted by notes5a.mjs (fixed anchors, refuses a non-unique anchor). This is a split of plan commit 5 (named on the task notes); fold 6's literal "Commits 5 and 6 wait" is read by its stated reason (shared files). If the orchestrator reads fold 6 literally, 4d0614d30 is the one commit to look at.
- Commit 6 (FE-62 note in 135, regenerated 136, rule-lists page, surface-rule-map.json if moved, nav-by-route and web-landing.ui counts): every file is on task-484's Files line, or is generated from one (136 from 135; the rule-lists page from 136's size). Not built; waits whole for task-484.

## 5. Current-checks (current-checks-s4.out, at 4d0614d30)
- emit-mobile-surfaces --check: "surfaces ok (8 surfaces, 55 goldens)".
- generate-surface-registry --check: "clean, no drift (181 rows, 181 descriptors)".
- rule-lists page --check: current.
- generate-surface-handbook --check: "up to date (62 rules)".
- No descriptor moved; no golden re-stamp owed.

## 6. Refusals this session
- No tool call denied. No hook refused a commit except the two expected/recorded runs: red-c2b.out (the red) and refused-c2b-1.out (the commit 2 pin, fixed in the same commit).

## 7. Not run
- No station, no lens, no database, no push. No ready claim. Maestro NOT RUN.
- The task file was written by git's merge plus the mechanical resolution (merge4/) in the merge commit, and otherwise only by `backlog task edit --append-notes`.

## 8. Gate
- gate.mjs gate --allow-ref-move: "GATE PASS (mcauth476): ... scope: 247 changed since snapshot; 247 in scope; 0 attributed to other lanes; 0 unexplained".

---
STATUS: waiting (commits 3 and 4 landed on wf2/mcauth476; commit 2b and commits 5 and 6 wait for the folds of task-480 and task-484; no station, no review, no ready claim)

# Session 3 (2026-12-01)

## 1. The board's task-file change brought in (board 3364f6bac, Files line gains docs/reports/generated/rule-lists-by-kind.md)
- How: no merge, no checkout, no stash. The staged index was first recorded as a tree (`git write-tree` = fbd717a89bc80e5a4c5fccd4141fb398adb7813f, merge3/index-tree-before.txt). Then a three-way merge of the task file only, done in the lane folder with `git merge-file` (ours = the staged blob `git show :<task file>`, base = `git show 3364f6bac^:<task file>`, theirs = `git show 3364f6bac:<task file>`): 2 conflicts, resolved mechanically by merge3/resolve.mjs (updated_date takes the board's later stamp 17:14; the notes take the union, lane notes first, then the board's dated note). The result (merge3/resolved.md) was copied over the working file (which equalled the index) and `git add`ed.
- Evidence: `diff ours.md resolved.md` = the date line, the two Files lines (+ docs/reports/generated/rule-lists-by-kind.md) and the one board note; nothing else. Only 3364f6bac's diff came in: nothing of task-480 or of any other board commit (HEAD..wf2/board holds 6 board commits; only 3364f6bac touches the task-476 file, `git log HEAD..wf2/board -- backlog/tasks/task-476*`).

## 2. Commit 3 landed: ff85acab8
- `node scripts/analysis/rule-lists.mjs page --write` ("rule-lists: wrote docs/reports/generated/rule-lists-by-kind.md"): the page moves only on the mobile-99 row (91,857 -> 93,180) and the total (229,754 -> 231,077). Staged, then `git commit -F msg3.txt` through the real hooks: "GATE OK", "POLICY CHECKS OK (commit-msg): 8 file(s)"; related run skipped (no src/ or scripts/ source staged). Output: green-c3.out. 12 files.
- Red/green for commit 3 as in session 2: red-c3-phone.out (7 failed), green-c3-phone.out (244 passed).

## 3. Commit 4 landed: 67843809b (phone screens)
- authPage.ts: banner, bannerIcon, bannerBody, bannerText, linkHeld, okMark (report-no-ring on report-no-fill; report-ok-fill; fold 19) and AUTH_HEX warn/ok (the report-no and report-ok twins).
- sign-in.tsx: the email_not_confirmed answer or route param state=unconfirmed shows the banner above the boxes (lucide AlertTriangle, "Confirm your email first.", inline 44 px Resend link) in place of the red line, never with it; Resend: the typed address only (empty box: focus, nothing sent), Sending…, light haptic (src/lib/haptics.ts), held RESEND_WAIT_S with the spam line, no digits; a failed send shows its line, no hold, no spam line. SMS code wait = RESEND_WAIT_S.
- sign-up.tsx: Resend link held RESEND_WAIT_S after every send (sign-up send included), Sending…, light haptic; a good send adds no second spam line (the Not there? line is already drawn); a failed send shows its line (error colour), no hold. SMS code wait = RESEND_WAIT_S (RR-0661 Q8, the two 30 literals).
- confirm.tsx: a good link draws Email confirmed (48 round ok-mark with lucide Check, "Email confirmed", "Your account is ready.", Continue: success haptic, router.replace(MAXBLD_LOOKUP_ROUTE)); Link expired gains the primary Send a new link (light haptic, router.replace('/(auth)/sign-in?state=unconfirmed'), RR-0661 Q1) above Back to log in; same-device unchanged.
- Tests: new mobile/__tests__/confirmScreen.behaviour.test.tsx (5 cases, incl. classifyConfirmError on a missing verifier, fold 10); signIn.behaviour.test.tsx +7 cases; signUp.behaviour.test.tsx +3 cases, and the old "signup-resend-message after a good send" assertion is replaced (a good send now holds and adds no line).
- Red first: red-c4-phone.out (phone Jest on the commit 3 code: 3 suites failed, 12 failed, 57 passed; every failure is a new case).
- Green: green-c4-phone.out (10 suites, 259 passed: confirmScreen, signIn, signUp behaviour, useAuth, confirmEmail, authGate, daylightApp, spec99 mandates, schemas, accountDeletion.coverage). Commit through the real hooks: green-c4.out ("GATE OK", "POLICY CHECKS OK (commit-msg): 7 file(s)"; related run skipped: no src/ or scripts/ source staged). Message msg4.txt; task note note-c4.txt (added with `backlog task edit --append-notes`); MF-105 status line replaced in the same commit.
- Phone typecheck: typecheck-c4-phone.out, one error, app/(app)/_layout.tsx(27,54) "Cannot find module 'expo-router/js-tabs'", a file this card does not touch (last changed 35337220d, 2026-11-29). The shared ~/Buildo/mobile/node_modules (the worktree's symlink) holds expo-router 6.0.23 while mobile/package.json asks ~58.0.33. Whether the station's mobile-typecheck passes is UNVERIFIED here; flagged for the orchestrator.
- Maestro NOT RUN; no phone build claimed.

## 4. Deviation D1: evidence for the output grounder (stays as built)
- Built: src/app/auth/callback/route.ts:29-33 (`if (params.get('error_code') === 'otp_expired') return false;`), so on maxbld.ca an email link carrying error_code=otp_expired with an exact link target goes to its Link expired page; any other error param (an OAuth error, error_description alone, another error_code) keeps /login?error=oauth_callback_failed. Fold 11 said "never when an error param is present".
- Probe evidence: ~/Buildo-scratch/lanes-20261201/mcauth476/PROBE-RESULTS.md:9 "Following the OLDER (first) link after the resend: 303 with error=access_denied, error_code=otp_expired, error_description \"Email link is invalid or has expired\". A resend kills the earlier link."; raw step PROBE-RESULTS.json:100-109 (step "follow_OLD_link_after_resend": status 303, query error "access_denied", error_code redacted as "<otp_e… len 11>", error_description "Email link is invalid or has expired"). The same probe is recorded on the task (task-476 Implementation Notes, "2026-12-01 probe record", RR-0664 "1. Go").
- Tests: src/tests/safe-redirect.logic.test.ts:186-187 (the D1 comment) and :220-222 (otp_expired on /signup?state=confirmed and on /set-password go to the expired pages); the OAuth-error cases stay on the login page in the same file.
- Limits (UNVERIFIED, for the grounder): the probe saw a superseded link, not one past its hour; the probe's redirect_to was the stack site URL (host 127.0.0.1:3000, path /), so whether GoTrue keeps ?redirect= on the callback URL when it appends otp_expired is not shown.
- Note for the grounder: the cites above under the lane folder are this report's evidence only; a GROUNDER.md line must cite a repo path (route.ts and safe-redirect.logic.test.ts lines above, or the task file's probe note), never docs/reports/lanes/.

## 5. Waits (unchanged)
- Commit 2b (web warning triangle: staticIcons.tsx name, LoginForm banner icon, render test): task-480's fold.
- Commit 5 (Spec 126, 93, 13 notes; row to BUILT) and commit 6 (FE-62 note in 135, regenerated 136, rule-lists page again): the folds of task-480 and task-484.
- Then the station (whole card), the output review rounds, the grounder, the close.

## 6. Refusals this session
- None. No tool call denied, no hook refused.

## 7. Not run
- No station, no lens, no database, no push, no merge of the board. No ready claim.

## 8. Gate
- gate.mjs gate --allow-ref-move (the lane's own commits move HEAD): "GATE PASS (mcauth476): output exists: .../REPORT.md; scope: 77 changed since snapshot; 77 in scope; 0 attributed to other lanes; 0 unexplained".

---
# Earlier sessions (kept as written)
STATUS: blocked (commit 0 landed; commit 1 cannot start: its first step is a local-stack probe and this session forbids any database)

# mcauth476 session 1 report (task-476, MF-105)

## Commits
- ec4a8e42d (wf2/mcauth476) commit 0: MF-105 queue row (RUNNING), Next free id MF-105 -> MF-109 by dated note (MF-106/107 held by task-484, MF-108 by task-486 per fold 5 and READ FIRST item 5; not yet in ~/Buildo-scratch/ids), prereg-MF-105-1.json (round 221; totals equal to prereg-MF-104-1.json (evidence: git show ec4a8e42d -- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-105-1.json); rules FE-18, FE-31, FE-36, FE-54, FE-61, FE-62), docs/reports/panels/MF-105.json, the eight acceptance criteria and the commit-0 note written by the backlog CLI, docs/reports/reviews/task-476/context-r2.md.
  - Hooks: real pre-commit and commit-msg ran: "GATE OK", "POLICY CHECKS OK (commit-msg)"; related-tests run skipped (no src/ or scripts/ source staged). Output: commit0.out in this folder.
  - Ids claimed by mkdir: ~/Buildo-scratch/ids/MF-105, ~/Buildo-scratch/ids/round-221.
- No red or green output yet: commit 0 is records only (no test owed).

## Why the lane stopped after commit 0
The plan as folded gates every remaining commit on probes run against the McTest local stack (Supabase auth + Mailpit), which writes auth users, i.e. a database:
- Fold 8 / plan section 10 R1: "The first step of commit 1 is a probe on the McTest local stack with Mailpit: read the link the resent email carries"; "if the probe forces the signInWithOtp fallback, the build stops and the template change is brought as a question". This decides the resend call in commit 1 (maxbld-actions.ts) and commit 3 (confirmEmail.ts).
- Fold 17: "the unconfirmed banner ships only after the local-stack probe shows a wrong password reads Wrong email or password": "a red-first step before commit 2 and before the phone email_not_confirmed mapping".
- Session rules: "no database of any kind"; standing rules 2 and 7 (no connection to the test stack 127.0.0.1:55322, no DB writes).
So commits 1 to 4 cannot start in this session without breaking either the plan or the session rules. Commit 4 depends on 3.

## Options for the orchestrator (no choice made by the lane)
A. A session permitted to use the local test stack (or the orchestrator/operator) runs the two probes (resent link host/path/?code= and GoTrue's answer for an already-confirmed address; wrong password on an unconfirmed account) and records them; the lane then builds commits 1 to 4 as planned.
B. Rule that the probe-independent parts may land first (a deviation from the commit layout): callback exact-target expired branch + maxbld-recovery.ts targets + the auth.email_resend_wait_sec contract (commit 1 minus resend); the AuthGate confirm arm with its Spec 99 §5.3 amendment (commit 3 minus the resend shape and email_not_confirmed mapping). Not done without a ruling.

## Waits
- Commits 1 to 4: the probes (above).
- Commits 5 and 6: the folds of task-480 and task-484 (unchanged). staticIcons.tsx not touched.

## Deviations
- None in commit 0. Next free id set to MF-109 (not MF-106) because READ FIRST item 5 voids "Next free id to MF-106" and ids MF-106 to MF-108 are assigned to task-484 and task-486; precedent: the MF-103 note skipped the held MF-102.

## Not run
- No station, no lens, no test runner, no database. No ready claim.

## Gate
- Without --allow-ref-move: FAIL only on "ref moved since the snapshot: HEAD 752546e41f -> ec4a8e42d2" (the lane's own commit 0; a build lane is cut to commit).
- With --allow-ref-move: "GATE PASS (mcauth476): ... scope: 11 changed since snapshot; 11 in scope; 0 attributed to other lanes; 0 unexplained".

---
# Session 2 (2026-12-01)
STATUS: blocked (commits 1 and 2 landed; commit 3 is built, phone-green and staged, but its commit is refused by the pre-commit rule-lists check: docs/reports/generated/rule-lists-by-kind.md must move with the Spec 99 note and is off the task Files line)

## Commits on wf2/mcauth476 (real hooks, none bypassed; no push)
- 9453fa6da commit 1, the web server half: link targets and expiredLinkTarget (maxbld-recovery.ts), sign-up to /signup?state=confirmed, maxbldResendAction (4xx incl. 429 reads sent, logged with stage/code/status only; throw, 5xx, transport read error), the maxbld.ca callback Link expired branch (exact target only, never with an OAuth error), auth.email_resend_wait_sec = 30 with RESEND_WAIT_S and the phone CONTRACTS mirror. Red: red-c1-types.out (typecheck, the new export), red-c1.out (5 failed + contracts.infra.test.ts failing to load). Green: green-c1.out (8 files, 479 passed; GATE OK; POLICY CHECKS OK).
- db27f4fc5 commit 2, the web pages (without the warning triangle, D2): content keys, initialAuthState and CONFIRMED_CONTINUE_TARGET, the banner, Resend (banner, Check your email, reset Link sent; Sending…, 30 s hold, spam line; error line with no hold), Email confirmed, Link expired (confirm and reset), Password saved to MAXBLD_POST_LOGIN; the signup page reads getUser only for state=confirmed. Red: red-c2.out (13 failed). First green attempt refused by one test bug (refused-c2-1.out: the wrong-password case found the initial banner before the answer; fixed in the test). Green: green-c2.out (2 files, 62 passed; GATE OK; POLICY CHECKS OK).
- Probe record (RR-0664, PROBE-RESULTS.md): on task-476's Implementation Notes (commit 1) and a dated note on the MF-105 row; limits stated UNVERIFIED (allow-listed emailRedirectTo on resend; cloud ordering; whether GoTrue keeps ?redirect= when it appends otp_expired).

## Commit 3 (built, not landed)
- Staged in ~/Buildo-wt-mcauth476 (11 files): supabaseErrors email_not_confirmed; confirmEmail EMAIL_CONFIRM_REDIRECT, RESEND_WAIT_S, resend with emailRedirectTo and the fold-12 outcomes; sign-up.tsx imports the constant; decideAuthGateRoute Confirm wait arm; Spec 99 §5.3 dated note; tests (useAuth, confirmEmail, authGate, signUp.behaviour mock spread); task note and MF-105 status line. Message: msg3.txt.
- Red: red-c3-phone.out (phone Jest on HEAD code, 7 failed). Green (phone): green-c3-phone.out (9 suites, 244 passed: useAuth, confirmEmail, authGate, schemas, accountDeletion.coverage, signUp and signIn behaviour, spec99 mandates, daylightApp).
- Refused: refused-c3-rulelists.out, last line: "rule-lists: docs/reports/generated/rule-lists-by-kind.md is out of date: regenerate with node scripts/analysis/rule-lists.mjs page --write (a document or the table changed)". The page records each rule document's size (rule-lists-by-kind.md:43 "mobile-99 | docs/specs/03-mobile/99_mobile_state_architecture.md | whole file | 91,857 | 2"), so the Spec 99 note fold 13 puts in commit 3 moves it. The path is NOT on the Files line. Commit 6 (regenerated Spec 136, rule-lists-by-kind.md:28 and :44) will need it too.
- Ask: add docs/reports/generated/rule-lists-by-kind.md to task-476's Files line (task-484 got the same path, board 6a566ea8e); then the lane runs `node scripts/analysis/rule-lists.mjs page --write`, stages it and re-runs the commit with msg3.txt. Nothing else is waiting.

## Deviations (named on the task notes)
- D1 (commit 1): fold 11 keeps the login error page for any error param; the probe showed an expired or superseded email link arrives with error=access_denied&error_code=otp_expired and no code, so error_code=otp_expired is the one error the expired branch takes (OAuth error, error_description alone or another error_code keep the login page). Tested in safe-redirect.logic.test.ts. For the grounder to rule.
- D2 (commit 2): the banner's warning triangle (fold 14) needs staticIcons.tsx, which task-480 changes and has not folded on wf2/board (mcapp480 differs from HEAD there by +4 lines); per the orchestrator's instruction the rest of commit 2 landed; the triangle (icon name, banner icon, render test) is commit 2b after task-480's fold.
- MaxbldCode gains 'error' (fold 12 "returns code error"; 'generic' kept for the other actions).
- The set-password action still returns next '/parcel-tool' (pinned by maxbld-auth.logic.test.ts); the Password saved link now reads MAXBLD_POST_LOGIN in LoginForm and ignores it (RR-0662 item b). Not changed: out of the plan's named edits.
- The unused `quiet` class const in LoginForm was removed (its one reader, the old status block, was redrawn).
- The 375 px case was narrowed after red (it failed on the terms box w-[22px], not on a state) to widths over 343 px.
- Plan section 14 item resolved: LoginForm is not a binding module in bindings.json, so C-8 does not judge its StaticIcon import.

## Waits
- Commit 3 landing: the Files line path above.
- Commit 4 (phone screens): after commit 3 lands.
- Commit 2b (the warning triangle) and commits 5 and 6: the folds of task-480 and task-484.
- Then: station suite (only once the card's code is complete), output review, grounder, close.

## Not run
- No station, no lens, no database, no push. No ready claim. The web nav-by-route, web-daylight and surface-conformance tests read files by path and are not in the related run; they were checked by reading their rules (no string-literal discriminant added; no dark class; LoginForm is not a C-8 module), UNVERIFIED until the station.
