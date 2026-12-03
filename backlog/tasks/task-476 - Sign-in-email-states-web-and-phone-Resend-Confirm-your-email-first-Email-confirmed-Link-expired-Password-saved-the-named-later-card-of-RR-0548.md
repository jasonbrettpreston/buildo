---
id: TASK-476
title: >-
  Sign-in email states, web and phone: Resend, Confirm your email first, Email
  confirmed, Link expired, Password saved (the named later card of RR-0548)
status: BUILT
assignee:
  - '@lane-mcauth476'
created_date: '2026-11-29T00:04:00Z'
updated_date: '2026-12-03T21:19:00Z'
labels:
  - McWeb
  - McApp
  - LANE-PHONE
milestone: m-2
dependencies:
  - TASK-474
references:
  - >-
    decision:RR-0557 RR-0558
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - docs/reports/reviews/task-476/GROUNDER-PLAN.md
  - docs/reports/reviews/task-476/TRIAGE-PLAN.md
  - docs/reports/reviews/task-476/seat-integration-1.md
  - docs/reports/reviews/task-476/seat-reality-check-1.md
  - docs/reports/reviews/task-476/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-12-01/mcauth476/REPORT.md
  - docs/reports/lanes/2026-12-01/mcauth476/GROUNDER.md
  - docs/reports/lanes/2026-12-01/mcauth476/TRIAGE.md
type: build
ordinal: 170210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's rulings RR-0557 and RR-0558 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2879-2890; verbatim "A - aligned with web", "aligned with web and phone", "1. Fine but let's try to limit scope creep in the future - we just want to get this working first"). It is the "named later card" of RR-0548 Q2 B (MD:2837) for the sign-in states card 9 (task-474) leaves out because they need new server behaviour.
Scope as approved, nothing more. Web: the Resend link; the "Email confirmed", "Link expired" and "Password saved" pages as the Small Pages v8 mock draws them (frames 2 to 4); "Confirm your email first." shown when it should (wording exists: scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json:14; whether it is wired is UNVERIFIED). Phone: "Confirm your email first.", "Email confirmed" and "Password saved"; the built Resend (mobile/app/(auth)/sign-in.tsx:665-680, sign-up.tsx:240-255) and "Link expired" (mobile/app/(auth)/confirm.tsx:72) are kept. One wording and one rule set on both (for example the 30-second resend wait). Out by earlier rulings: the terms checkbox (MF-46 D-2 b), Continue with Apple (MF-46 DECISIONS-v1.md:66). Every page is Daylight (RR-0546, RR-0558): not a choice; the planner measures whether the phone sign-in pages MaxBLD users see are dark (mobile/app/(auth)/ reads zinc dark with Buildo wording on wf2/board; UNVERIFIED which users reach them) and reports it as a defect with its card, without widening this one. Cut after card 9 (task-474) folds: card 9 restyles the same web sign-in pages. No plan yet: Files line, queue row and acceptance criteria come from the planner.
Files: backlog/tasks/task-476 - Sign-in-email-states-web-and-phone-Resend-Confirm-your-email-first-Email-confirmed-Link-expired-Password-saved-the-named-later-card-of-RR-0548.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-105-1.json, docs/reports/panels/MF-105.json, docs/specs/_contracts.json, mobile/src/constants/contracts.ts, src/tests/contracts.infra.test.ts, src/lib/auth/maxbld-recovery.ts, src/lib/supabase/maxbld-actions.ts, src/app/auth/callback/route.ts, src/lib/surfaces/maxbld-auth.ts, scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json, src/components/auth/LoginForm.tsx, src/app/(maxbld)/parcel-tool/MaxbldAuthClient.tsx, src/app/(maxbld)/parcel-tool/login/page.tsx, src/app/(maxbld)/parcel-tool/signup/page.tsx, src/app/(maxbld)/parcel-tool/reset-password/page.tsx, src/tests/maxbld-auth.logic.test.ts, src/tests/LoginForm.ui.test.tsx, src/tests/safe-redirect.logic.test.ts, src/tests/use-server-exports.logic.test.ts, src/tests/surfaces/web-daylight.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/confirmEmail.ts, mobile/src/lib/auth/decideAuthGateRoute.ts, mobile/src/constants/authPage.ts, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/__tests__/useAuth.test.ts, mobile/__tests__/confirmEmail.test.ts, mobile/__tests__/authGate.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/confirmScreen.behaviour.test.tsx, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/spec99.mandates.lint.test.ts, docs/specs/00-architecture/13_authentication.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/93_mobile_auth.md, docs/specs/03-mobile/99_mobile_state_architecture.md, src/components/surfaces/web/staticIcons.tsx, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/maxbld-resend.infra.test.ts, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Web and phone Log in: an unconfirmed sign-in shows the banner "Confirm your email first." with an inline Resend link (warning triangle first), replacing the red error line; it ships only after the local-stack probe shows a wrong password reads "Wrong email or password" (plan section 3 row 1; folds 14 and 17); proven red first in LoginForm.ui.test.tsx and signIn.behaviour.test.tsx
- [ ] #2 Resend on both platforms (sign-in banner, Check your email, web reset Link sent): the typed or known address only; Sending… while sending; held 30 s from the one shared setting auth.email_resend_wait_sec (_contracts.json and its phone mirror); then "Not there? Check your spam folder."; every GoTrue answer for an address, rate limit included, reads sent and a rate limit is logged with no address; a transport or 5xx failure returns code error, starts no hold and shows no spam line; the resent link carries the platform confirm path (web callback, maxbld://auth/confirm) (plan section 3 R1 to R6; folds 9, 12, 16; RR-0661 Q3, Q8)
- [ ] #3 Check your email uses the mock wording "We sent a link to {email}. Open it on this device to finish." on web and phone, with the Resend link above Back to log in (plan section 3 row 2; RR-0661 Q2)
- [ ] #4 Web Email confirmed at /signup?state=confirmed, shown only with a session (else the form): ok-mark, "Email confirmed", "Your account is ready.", Continue to /terms-accept?redirect=/subscribe (RR-0662 item 2); phone Confirm success shows Email confirmed and Continue replaces to the Lookup, with AuthGate waiting on [(auth),confirm] for a signed-in user (Spec 99 §5.3 amendment in commit 3) (plan section 3 row 3; fold 13)
- [ ] #5 Link expired: an expired or failed confirm link lands on /signup?state=expired and an expired reset link on /reset-password?state=expired, only on an exact redirect match and never when an OAuth error param is present; an unrecognised redirect keeps /login?error=oauth_callback_failed; both pages show Send a new link (to Log in in the Confirm your email first state) and Back to log in; the phone Confirm invalid state adds Send a new link (plan section 3 rows 4 and 5; folds 11 and 14; RR-0661 Q1)
- [ ] #6 Web Password saved: ok-mark, title, "You're logged in.", primary Search an address to MAXBLD_POST_LOGIN (RR-0662 item b); phone Password saved is served by the web page (plan section 3 row 6; RR-0661 Q5)
- [ ] #7 Every new control reuses the 44 px classes and is Daylight from existing report-* tokens and existing components; the warning triangle joins the web icon list (commit 2) with the FE-62 note in Spec 135 and regenerated Spec 136 in commit 6; web-daylight.logic.test.ts and the FE-15 canaries stay green unedited; Maestro is NOT RUN and no phone build is claimed (plan section 4 Acceptance; folds 14, 15, 19, 20)
- [ ] #8 Every changed path is on the task Files line; each commit carries Task: task-476 and the MF-105 status line; the definition of done holds (plan section 12; Spec 137 rule 3)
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
### READ FIRST: what is void in the text below (fold check, 2026-12-01; ruling RR-0662)

The original plan text is kept below for its facts and cites. Where it differs from this list, the RR-0662 block or the Round 1 folds, this list and they win. Nothing on this card waits on the operator.
1. Q4 and Q6 are ANSWERED by the operator in RR-0662 (QA by item 2, QB by item b). Void: "they wait for the operator"; fold 1's "Q4: see fold 3 (built default differs)" and "Q6: see fold 4"; the heading "(each default is built meanwhile)" as it applies to QA and QB; and QA's "Built meanwhile: Continue goes straight to /subscribe with no terms hop". Built: on web Email confirmed, Continue goes to /terms-accept?redirect=/subscribe; if a CONFIRMED_CONTINUE_TARGET constant is kept, that is its value. The Password saved button keeps the label Search an address and its target is MAXBLD_POST_LOGIN.
2. QC and QD were not put to him; their built defaults stand.
3. Resend outcomes (fold 12 wins): resend success and over_email_send_rate_limit read code sent; a transport or 5xx failure returns code error, starts no hold and shows no spam line. Void: the Commit 1 sentence that a generic error reads sent, "always returns" sent, and "one outcome ok true always".
4. Commit 6 (fold 14 wins): O1 is answered (RR-0661). The warning triangle name in the web icon list, the banner icon and the test that the new name renders are in commit 2. Commit 6 holds only the FE-62 note in Spec 135 and the regenerated Spec 136, and waits for the folds of task-480 and task-484, not for O1. Void: "HELD for operator item O1", R7 and the O1 default.
5. Queue ids: this card is MF-105. Void: Commit 0's "Next free id to MF-106"; the Next free id line moves by dated note and the larger value wins (task-484 takes MF-106 and MF-107, task-486 MF-108).

PLAN-476-v1: sign-in email states on web and phone. Planner draft, read-only.

Tip read: wf2/board at 97635adab, worktree /Users/brettpreston_macmini/Buildo-wt-board. Card 9 (task-474) is folded here (1c2a4b20c) and so is task-479 (4e697904e). Nothing was written and no test, hook, generator, database or model was run.

Short names:
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- SP = ~/Buildo-scratch/mcfrontend/small-pages-v8/
- LF = src/components/auth/LoginForm.tsx
- MA = src/lib/supabase/maxbld-actions.ts
- CB = src/app/auth/callback/route.ts
- WC = scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json

Domain mode: Cross-Domain (web pages, a server action, the shared callback route, and the phone).

## 0. Three premises on the card no longer hold at this tip
1. **The phone sign-in pages are already Daylight, so there is no defect there.** mobile/app/(auth)/*.tsx has 0 `zinc`/`Buildo` hits; they were restyled by task-479 (authPage.ts:1-10, sign-in.tsx:8-13). Every MaxBLD phone user reaches them: APP_PRODUCT is 'parcel_tool' (mobile/src/lib/appShell.ts:37), and AuthGate sends a signed-out MaxBLD user to /(auth)/sign-in (mobile/src/lib/auth/decideAuthGateRoute.ts:80-83).
   - A dark defect does remain elsewhere: mobile/app/_layout.tsx:284-326 (the reactivation modal and the profile-error retry, `bg-zinc-950`, `bg-black/70`).
   - AuthGate skips those arms for parcel_tool (decideAuthGateRoute.ts:77-79), but the render branch at _layout.tsx:320 tests `user && profileError` directly. Whether a MaxBLD user can reach it is UNVERIFIED.
   - Recommended home: a new small defect card, not this one (RR-0558).
2. **The card's Resend cites are stale.** sign-in.tsx is 501 lines. Its only "Resend" (:471-490) is the SMS code resend inside the phone sheet, which is gated off (PHONE_AUTH_ENABLED). The built email Resend is on sign-up's Check your email (sign-up.tsx:186-199, :336-353). "Link expired" is now at confirm.tsx:87.
3. **The terms box is not out any more.** RR-0588/RR-0591/RR-0594 reversed MF-46 D-2 b. The box is built on web Create account (LF:273-279) and on phone sign-up (sign-up.tsx:124-132). Nothing is owed here. Continue with Apple stays off the web (RR-0586 item 3).

## 1. RULES QUOTED
- RR-0557, MD:2880, verbatim: "A - aligned with web". MD:2883: "aligned with web and phone".
- RR-0558, MD:2887, verbatim: "2. There are no dark pages - stop creating them - there is only daylight  1. Fine but let's try to limit scope creep in the future - we just want to get this working first". The scope that was put to him is at MD:2888.
- RR-0548, MD:2835/2837: "Q1b Q2B Q3A". Q2 B: "the rest go to a named later card".
- RR-0546, MD:2824: "All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion".
- RR-0545, MD:2819 (Daylight landing).
- RR-0533, MD:2752: build from the earlier approved mock, never the cut-down one.
- RR-0582, MD:3006: "They should follow or be exactly the same are the MAxBLD Small Pages".
- RR-0583, MD:3010: "MAX BLD logo and tagline line need to be in the same place - modularize the build".
- RR-0544, MD:2809: "Card 8 1A" (sign-in lands on Account while the web lookup is off; host-policy.ts:150 MAXBLD_POST_LOGIN '/account').
- RR-0591, MD:3061-3062: the terms box is on create account only. RR-0594: one server-side terms check.
- Handbook 136, lines:
  - fe.31 :124: "every string from content"; "Every build reuses existing components, bindings and patterns; a new library, component kind or binding is an operator ruling first".
  - fe.36 :139: "Navigation is a route ... a view is never swapped by local state".
  - fe.47 :172: "every debounce, page size, stale time and rate limit is a registered logic variable" (OWED).
  - fe.50 :181: "Sign-in is the existing Buildo sign-in (web and mobile), shared and declared".
  - fe.54 :193: "An unhandled state is a FAIL, not a blank screen."
  - fe.57 :202: the 44 px floor.
  - fe.61 :214: "no dark class ... in ... the MaxBLD branch of the shared sign-in form".
  - fe.62 :217: the closed icon list "(house mark, arrow, tick, bell, search glass, chevron ...)".
- Spec 126:72: "**Queue row first.** No McFrontend work starts without its row". Spec 126:978 is the `web_login` row: "new MaxBLD strings from content".
- Spec 137:
  - :98 Rule 3: "The status line changes in the same commit as the work."
  - :102 Rule 4: a ruling enters as a verbatim dated note.
  - :62: the status line form.
- Engineering standards:
  - :14 the 44 px floor.
  - :139 and :432 "All catch blocks use `logError(tag, err, context)`".
  - :421 "Never include user names, emails, addresses in event properties".
  - §11 :258-259 "Touch targets ≥ 44px", "375px viewport test in test plan".
  - §11 Cross-Layer: "Any numeric threshold that crosses ... is sourced from `docs/specs/_contracts.json`".
- Spec 90:85, the 44 px floor. Spec 90:118, "Use `expo-haptics` on major interactions."
- Spec 98:79: unit tests cover logic and router guards. Spec 98:87: router branch coverage.
- Spec 99:
  - :37 "Adding ... a new routing `useEffect` requires either matching an existing pattern in §3-§5 or amending".
  - §5: routing authority.
- Spec 93:
  - :147 "deliberate anti-account-enumeration design choice".
  - :295 "Resend disabled for 30s after initial send".
  - §8.1 :570 "resend mitigates mail-provider security scanners".
- Card cites:
  - 124a_step_standard_policy_appendix.md:988 "no change adds a tool, field or rule its card or ruling did not name". As cited by the card, but the text at :988 at this tip is an R-IV row; the line has drifted, UNVERIFIED where it now sits.
  - .cursor/MCBYLAWS-QUEUE.md:107 "Quote the rule first".
- Spec 132 (step handbook) governs pipeline steps only. No step is touched; nothing applies beyond red-first.

## 2. FACTS FOUND
**Web**
- F1. "Confirm your email first." is wired, but only as the red error line. LF:156 runs `/confirm/i.test(result.error) ? t['login.unconfirmed']`. There is no banner and no Resend. The mock draws a banner with Resend link (SP login.html frame 4, :300-312).
- F2. The web has no resend action. MA exports signUp, reset, setPassword, acceptTerms, signOut, delete and keep. The WC $comment says "Resend stays out (task-476)".
- F3. The web sign-up link goes to `linkTo('/terms-accept')` (MA:69). This is pinned at src/tests/maxbld-auth.logic.test.ts:48 and :90.
- F4. CB:49 sends every failed or absent code to `/login?error=oauth_callback_failed`. No MaxBLD page reads `?error`, so an expired confirm or reset link lands on a plain Log in with nothing shown (LF, MaxbldAuthClient.tsx:10-13). This is pinned for Buildo at src/tests/safe-redirect.logic.test.ts:168-171.
- F5. "Password saved" and "Link expired" exist only as text status blocks, local `outcome` state at LF:239-250 (title, body, one quiet link). The mock draws more:
  - an ok-mark;
  - a primary button;
  - for Link expired, the pair "Send a new link" plus "Back to log in" (SP reset-password.html :296-312, create-account.html :303-321).
  - There is no "Email confirmed" anywhere on the web.
- F6. safeRedirectPath keeps the query string of a host-table path (src/lib/auth/safe-redirect.ts:44-53). So `/signup?state=…` and `/reset-password?state=…` pass with no new host row.
- F7. Existing tokens cover the mock with no new tokens:
  - report-ok and report-ok-fill (globals.css:99, :118);
  - report-no, report-no-fill and report-no-ring (:100, :120, :126);
  - the phone twins (mobile/tailwind.config.js:31-57).
  - The tick is in the web icon list (staticIcons.tsx:15). There is no warning triangle, and the web has no icon library.

**Phone**
- F8. mapSupabaseError has no `email_not_confirmed` case, so it falls to "Sign-in failed. Please try again." (mobile/src/lib/supabaseErrors.ts:14-37). This is pinned at mobile/__tests__/useAuth.test.ts:496-498.
- F9. Phone resend is `supabase.auth.resend({ type: 'signup', email })` (confirmEmail.ts:118):
  - it has no emailRedirectTo and no wait;
  - on failure it shows mapped text, so a rate limit shows "Too many attempts…";
  - on success it shows "Confirmation email sent — check your inbox.";
  - pinned at mobile/__tests__/confirmEmail.test.ts:154-167 and signUp.behaviour.test.tsx:342-344.
- F10. When the confirm exchange succeeds, the screen keeps the spinner and AuthGate navigates (confirm.tsx:51-54). The parcel_tool arm sends any signed-in user who is outside (app) to the Lookup (decideAuthGateRoute.ts:84-86). There is no "Email confirmed" screen.
- F11. Phone "Forgot password?" opens the web reset page in an in-app browser (maxbldHelp.ts:57-63). The phone has no set-password screen, so phone "Password saved" today is the web page.
- F12. Phone "Link expired" has Back to log in only (confirm.tsx:94-104). Its header names Send a new link as "task-476's (departure D9)" (:21-22).

**Contracts and config**
- F13. docs/specs/_contracts.json and its phone mirror mobile/src/constants/contracts.ts already exist, pinned by src/tests/contracts.infra.test.ts:129-212. This is the existing home for one cross-layer number.
- F14. supabase/config.toml (local stack):
  - enable_confirmations true (:241);
  - max_frequency "1s" (:245);
  - otp_expiry 3600 (:249);
  - email_sent = 2 per hour (:212);
  - the redirect allowlist includes "maxbld://auth/confirm" and "https://maxbld.ca/auth/callback**" (:172).
  - The cloud values are UNVERIFIED.

**Queue**
- F15. The next free id is MF-105 (.cursor/MCFRONTEND-QUEUE.md:5). ~/Buildo-scratch/ids/ holds MF-100 to MF-104, so MF-105 is unclaimed. The commit 0 form is 81f5bdb16 (task-479).
- F16. Card 9's Spec 126 note says "Help Send off until task-476" (task-474 notes, session 20). This card names no Help Send work (see Q7).

## 3. THE STATES AND FRAMES (Small Pages v8 frames 2-4: login.html, create-account.html, reset-password.html)

| State | Frame | Web today → built here | Phone today → built here |
|---|---|---|---|
| Confirm your email first. + Resend link | login.html state 4 (:300-312) | red line only → the banner above the fields (report-no-fill bg, report-no-ring border, 14/20) holding the sentence and a Resend link button; on a sign-in answer, or on /login?state=unconfirmed | "Sign-in failed…" → the same banner on Log in, from `email_not_confirmed`, or from route param state=unconfirmed; triangle from lucide AlertTriangle (already used, SurfaceRenderer.tsx:22) |
| Check your email + Resend link | create-account.html state 3 (:292-301) | text block only → adds Resend link (secondary button) above Back to log in | built → kept; the resend rule below; wording per Q2 |
| Email confirmed | create-account.html state 4 (:303-311) | none → /signup?state=confirmed (shown only with a session; else the form): ok-mark (StaticIcon tick in report-ok on report-ok-fill, 48 round), "Email confirmed", "Your account is ready.", primary Continue (Q4) | none → confirm.tsx success state: ok-mark (lucide Check), the same words, Continue → router.replace(Lookup); MaxbldAppGate then shows No plan (mock note "app → No plan") |
| Link expired (confirm link) | create-account.html state 5 (:314-321) | lands on blank /login → /signup?state=expired: title, "Ask for a new link.", primary "Send a new link" (Q1), text button "Back to log in" | title + Back → adds primary "Send a new link" (Q1) |
| Link expired (reset link) | reset-password.html state 5 (:306-312) | blank /login → /reset-password?state=expired; set-password's own 'expired' outcome drawn the same; Send a new link → /reset-password | the web page (F11; Q5) |
| Password saved | reset-password.html state 4 (:296-303) | text block → ok-mark, title, "You're logged in.", primary "Search an address" (built link, Q6) | the web page (F11; Q5) |

**One rule set on both (RR-0557):**
- R1. Resend goes to the typed or known address. It gives one outcome for every address, including errors and rate limits, so nothing is enumerated.
- R2. After each send, Resend is held for 30 s: auth.email_resend_wait_sec in _contracts.json, the same value as the built SMS wait (Spec 93:295). The label does not change and no countdown digits are shown (the WC no-digit lock is at maxbld-auth.logic.test.ts:234).
- R3. While it is sending, the label reads "Sending…" (the existing reset.busy key; the phone already says "Sending…").
- R4. After a send, the line "Not there? Check your spam folder." shows. That is the existing signup.sent.spam key, and the phone already has the words.
- R5. The new link opens the same platform's confirm path: the web callback, or maxbld://auth/confirm.
- R6. Resend is disabled while the email box is empty, so no new sentence is needed.

## 4. THE CHANGE IN BUILD ORDER (each commit edits the MF-105 status line and the task file)
**Commit 0. Register the row.**
- Files: prereg-MF-105-1.json (no by-law moves), docs/reports/panels/MF-105.json, and the MF-105 row in .cursor/MCFRONTEND-QUEUE.md (LATER→RUNNING, Next free id → MF-106 with a dated note).
- It follows the 81f5bdb16 form and is committed alone. Claim ~/Buildo-scratch/ids/MF-105 first.

**Commit 1. Web server half.**
- maxbld-recovery.ts (pure, not 'use server'): CONFIRM_LINK_TARGET '/signup?state=confirmed', RESET_LINK_TARGET '/set-password', and their expired targets.
- MA: sign-up links to CONFIRM_LINK_TARGET; new `maxbldResendAction(email)`:
  - calls `resend({ type:'signup', email, options:{ emailRedirectTo: linkTo(CONFIRM_LINK_TARGET) } })`;
  - always returns `{code:'sent'}`;
  - logs `logError(TAG, err, {stage:'resend'})` with no email.
- CB: on the maxbld host, a failed or missing code whose redirect equals one of the two link targets goes to its expired state. OAuth and Buildo are unchanged.
- The contracts value, plus RESEND_WAIT_S in src/lib/surfaces/maxbld-auth.ts.

**Commit 2. Web pages.**
- WC gets new keys confirmed.title, confirmed.body, confirmed.continue and resend.link. The words are the mock's (frames 2-4 approved 2026-11-11, quoted in the WC $comment).
- LF (MaxBLD branch only; the Buildo sha pin at maxbld-auth.logic.test.ts:15 stays):
  - `variant.initial` (closed: confirmed, expired, unconfirmed);
  - the banner;
  - status() redrawn to the mock (ok-mark, primary link, text button);
  - the Resend button with R1-R6.
- The login, signup and reset-password pages parse `state` through one closed parser in maxbld-auth.ts. MaxbldAuthClient passes it on.

**Commit 3. Phone logic.**
- supabaseErrors.ts: `email_not_confirmed` → "Confirm your email first."
- confirmEmail.ts:
  - resend with emailRedirectTo 'maxbld://auth/confirm';
  - one outcome `{ok:true}` always, with Sentry tags only;
  - RESEND_WAIT_S from CONTRACTS.
- decideAuthGateRoute.ts: in the parcel_tool arm, a signed-in user on ['(auth)','confirm'] gets `wait`. This is a one-line arm, with a Spec 99 §5.3 note in commit 5.

**Commit 4. Phone screens.**
- authPage.ts: banner and okMark classes, all from report-* keys.
- sign-in.tsx: the banner plus Resend; the `state` param read with useLocalSearchParams.
- sign-up.tsx: R2-R4 on the built Resend (the old sentence is removed).
- confirm.tsx:
  - Email confirmed + Continue (haptic success);
  - Link expired + Send a new link (a role and a name; router.replace to sign-in with state=unconfirmed).

**Commit 5. Specs.**
- Dated notes (M-246) in:
  - Spec 126 §11b.3 web_login and §11b.7 W2;
  - Spec 93 §4 and §8.1;
  - Spec 99 §5.3;
  - Spec 13 §3.3 (CB).
- The row goes to BUILT. This waits for task-480's fold (126 and 99 are shared).

**Commit 6. HELD for operator item O1 and task-480's fold.**
- The warning triangle joins the web closed icon list (staticIcons.tsx), with an FE-62 dated note in 135 and 136 regenerated (the --check decides whether surface-rule-map.json moves).
- The LF banner gains the icon.

**Acceptance:**
- every state in section 3 is proven by its red-first test;
- the FE-15 canaries (src/tests/surfaces/mcfront-proof.infra.test.ts) stay green unedited;
- web-daylight.logic.test.ts stays green unedited;
- no phone build is claimed (Spec 98 §5).

## 5. TESTS FIRST (red, then green, per commit; phone tests with the phone Jest runner from mobile/)
**Commit 1:**
- maxbld-auth.logic.test.ts:
  - :48 and :90 flip to the confirm target;
  - resend success, generic error and `over_email_send_rate_limit` each read `{code:'sent'}`;
  - the resend passes emailRedirectTo;
  - the logError context holds no "@".
- safe-redirect.logic.test.ts:
  - on the maxbld host, a failed exchange with redirect=/signup?state=confirmed goes to /signup?state=expired;
  - no code with /set-password goes to /reset-password?state=expired;
  - an OAuth failure, and Buildo at :168-171, are unchanged;
  - a junk redirect still falls back.
- contracts.infra.test.ts: a new row for each of the two consumers, red before the constants exist.

**Commit 2:**
- LoginForm.ui.test.tsx:
  - an unconfirmed answer shows the banner, and Resend calls the action with the typed email;
  - with fake timers, Resend is disabled for 30 s, then enabled;
  - R4 shows after a send;
  - it is disabled while the email is empty;
  - each `initial` renders its frame (the Continue, Send a new link and Back hrefs).
- maxbld-auth.logic.test.ts:
  - the class strings per the mock;
  - the new keys have no digit;
  - an unknown `state` falls back to the form;
  - confirmed with no session falls back to the form;
  - a 375 px class case (no fixed width beyond max-w-[430px]).

**Commit 3:**
- useAuth.test.ts (the new case; :496-498 still generic for unknown).
- confirmEmail.test.ts: :154 call shape with emailRedirectTo; :162 rate limit now ok.
- authGate.test.ts: signed in on ['(auth)','confirm'] waits; the :336 SEGMENTS cases are unchanged.

**Commit 4:**
- signIn.behaviour.test.tsx: the banner on `email_not_confirmed`; the state param; Resend with the 30 s hold and the haptic.
- signUp.behaviour.test.tsx: :342-344 changes to R4, with the 30 s hold.
- New mobile/__tests__/confirmScreen.behaviour.test.tsx:
  - success shows Email confirmed and does not navigate on its own;
  - Continue replaces to the Lookup;
  - invalid shows Send a new link with role and name;
  - same-device is unchanged.
- daylightApp.test.ts, nav-by-route.logic.test.ts and spec99.mandates.lint.test.ts must stay green; the lane re-measures any exception count.

**Commit 6:**
- static-web-binding.ui and web-landing.ui (:258 unknown icon still throws).
- The new name renders.

## 6. SECURITY, PRIVACY AND FAILURE PATHS
- **Account enumeration.**
  - Resend gives one outcome for every address on both platforms. A rate limit is the one GoTrue answer that only exists for real accounts, so it is folded into "sent" (red tests above).
  - The login banner shows only after GoTrue accepts the password. That ordering is GoTrue's and is UNVERIFIED on the installed version. The lane checks it once on the local test stack: a wrong password to an unconfirmed account must read "Wrong email or password".
  - Expired pages show no address.
  - The existing phone strings "No account found with that email." and "That email is already registered." are out of scope (NOT BUILT).
- **Rate limits.**
  - The client holds 30 s on both platforms (one contract value).
  - The server limits are GoTrue's per-address max_frequency and the hourly email_sent; the cloud values are UNVERIFIED.
  - Web resends leave from the server's IP (like signUp and reset today). Whether GoTrue's per-IP buckets see the visitor IP is UNVERIFIED (risk R3).
- **Logging.**
  - Web: logError with tag and stage only, never the email (the MA header rule). CB keeps its existing logError on a failed exchange; the expired branch adds no log.
  - Phone: Sentry tags only (confirmEmail.ts:81-84 pattern).
  - No new analytics event, and no email in any event (eng-std :421).
- **Failure paths.**
  - Every expired or failed link gets a drawn page, never a blank Log in (fe.54).
  - A crafted `?state=confirmed` with no session shows the form.
  - A crafted phone deep link fails the exchange and shows Link expired.
  - The redirect allowlist stays the safe-redirect host table.

## 7. DB IMPACT
None. No migration, no table, no SQL. The supabase config is unchanged.

## 8. OPERATOR STEPS AND THE WALK
**Steps:**
- Claim MF-105.
- Answer O1 and Q1-Q8.
- Confirm in the cloud dashboard that the redirect allowlist carries https://maxbld.ca/auth/callback** and maxbld://auth/confirm, and read the email limits there.

**Walk:**
- Web:
  1. Create an account and see Check your email.
  2. Resend, then try again within 30 s (held).
  3. Log in before confirming and see the banner; Resend from it.
  4. Open the confirm link: Email confirmed, then Continue.
  5. Open the same link again: Link expired, then Send a new link.
  6. Reset the password: Password saved.
  7. Open an old reset link: Link expired.
- Phone: the same, in the app: Log in banner, confirm screen confirmed and expired, Continue to No plan.

## 9. NOT BUILT HERE
- "Use a different email" on web Check your email (drawn in the mock, not named by the card).
- "It works for one hour" (ruled out, MF-46 fold 6).
- The phone same-device wording.
- The phone strings "No account found…" and "already registered".
- A native phone set-password screen (Q5).
- FE-47 admin registration of the wait (Q8).
- Help Send (Q7).
- The dark phone root-layout screens (section 0, own card).
- The /terms-accept page look (held by RR-0642).

## 10. RISKS
- **R1 (high).** supabase-js `resend()` may send no PKCE challenge. If so, the resent link may come back with implicit tokens (#access_token) and no `?code=`, so both CB and parseConfirmDeepLink would read it as expired. That would also mean the phone resend built today is already broken. UNVERIFIED.
  - The first step of commit 1 is a probe on the McTest local stack with Mailpit: read the link the resent email carries.
  - Fallback if implicit: resend through `signInWithOtp({ email, options:{ shouldCreateUser:false, emailRedirectTo } })`, which does carry PKCE. That is a plan change, brought back.
- **R2.** A web link opened in a different browser fails PKCE and shows "Link expired", where the phone has a distinct same-device page.
- **R3.** GoTrue per-IP limits for server-side resends.
- **R4.** The `/confirm/i` detection at LF:156 is regex on a message. It is kept, not moved to `error.code`, so the shared Buildo action is not touched.
- **R5.** The AuthGate arm change is a routing-authority edit (Spec 99:37). A person who never taps Continue stays on Email confirmed.
- **R6.** The mock's banner fill #fbeceb and ok fill #e3f0e7 are not tokens. The nearest are report-no-fill and report-ok-fill, which is a small, named departure.
- **R7.** Until O1 is answered, the web banner draws without the triangle. This is a named temporary departure.

## 11. SHARED FILES WITH TASK-480 AND ORDER
Shared with task-480's Files line:
- .cursor/MCFRONTEND-QUEUE.md (every commit);
- docs/specs/02-web-admin/126_maxbld_surface_standard.md (commit 5);
- docs/specs/03-mobile/99_mobile_state_architecture.md (commit 5);
- src/components/surfaces/web/staticIcons.tsx (commit 6; task-480 adds clock);
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (commit 6);
- docs/specs/02-web-admin/136_mcfrontend_handbook.md (commit 6, generated).

Every other path is disjoint.

**Verdict:**
- Commits 0-4 can build at the same time as task-480. The queue edits touch only the MF-105 row and the Next free id line, and are resolved at merge with the "whichever lands last keeps the larger value" note, as card 9 did.
- Commit 5 and commit 6 must wait for task-480's fold, then merge the board in and regenerate 136.

## 12. Files line
Files: backlog/tasks/task-476 - Sign-in-email-states-web-and-phone-Resend-Confirm-your-email-first-Email-confirmed-Link-expired-Password-saved-the-named-later-card-of-RR-0548.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-105-1.json, docs/reports/panels/MF-105.json, docs/specs/_contracts.json, mobile/src/constants/contracts.ts, src/tests/contracts.infra.test.ts, src/lib/auth/maxbld-recovery.ts, src/lib/supabase/maxbld-actions.ts, src/app/auth/callback/route.ts, src/lib/surfaces/maxbld-auth.ts, scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json, src/components/auth/LoginForm.tsx, src/app/(maxbld)/parcel-tool/MaxbldAuthClient.tsx, src/app/(maxbld)/parcel-tool/login/page.tsx, src/app/(maxbld)/parcel-tool/signup/page.tsx, src/app/(maxbld)/parcel-tool/reset-password/page.tsx, src/tests/maxbld-auth.logic.test.ts, src/tests/LoginForm.ui.test.tsx, src/tests/safe-redirect.logic.test.ts, src/tests/use-server-exports.logic.test.ts, src/tests/surfaces/web-daylight.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/confirmEmail.ts, mobile/src/lib/auth/decideAuthGateRoute.ts, mobile/src/constants/authPage.ts, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/__tests__/useAuth.test.ts, mobile/__tests__/confirmEmail.test.ts, mobile/__tests__/authGate.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/confirmScreen.behaviour.test.tsx, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/spec99.mandates.lint.test.ts, docs/specs/00-architecture/13_authentication.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/93_mobile_auth.md, docs/specs/03-mobile/99_mobile_state_architecture.md, src/components/surfaces/web/staticIcons.tsx, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/maxbld-resend.infra.test.ts, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md

## 13. OPERATOR ITEM AND QUESTIONS (default built meanwhile)
- **O1.** Add a warning triangle to the web closed icon list (FE-62; fe.31 says a new part is a ruling first). Default: commit 6 is held and the banner draws without the icon.
- **Q1.** Where "Send a new link" on an expired confirm link goes, since the page knows no address.
  - A (default): Log in in the drawn "Confirm your email first" state, where the typed email gets the link.
  - B: a new email box on the expired page (not drawn).
  - C: Create account again.
- **Q2.** One Check your email wording on both.
  - A (default): the mock's "We sent a link to {email}. Open it on this device to finish." It is the same for every address.
  - B: the web's built "If the address can be used…" on both.
- **Q3.** After a resend.
  - A (default): Sending…, a 30 s hold, and the drawn line "Not there? Check your spam folder."; no new sentence.
  - B: a new sentence of his.
- **Q4.** Web Email confirmed, Continue.
  - A (default): the plans page through the terms step (/terms-accept?redirect=/subscribe; mock "Web → Plans").
  - B: Account (RR-0544 1A).
- **Q5.** Phone Password saved.
  - A (default): the web page serves it (F11).
  - B: a native screen with a recovery deep link (a larger change).
- **Q6.** Password saved "Search an address" while the web lookup is off.
  - A (default): as built (/parcel-tool).
  - B: Account.
- **Q7.** Card 9's Spec 126 note sends Help Send to task-476; this card does not name it. Default: not built here; the orchestrator corrects the pointer.
- **Q8.** The 30 s wait.
  - A (default): one _contracts.json value.
  - B: an admin logic variable per fe.47 (OWED).

## 14. NOT VERIFIED
- The GoTrue answer order for unconfirmed sign-in (R1 area) and the resend PKCE behaviour (R1).
- The cloud Supabase limits and allowlist.
- Whether a MaxBLD user reaches the dark _layout.tsx screens.
- Whether LF may import StaticIcon under surface-conformance C-8 (it is not a binding module).
- The nav-by-route exception counts after the edits.
- Whether surface-rule-map.json moves with a 135 note.
- Whether a McTest scenarios.json row is owed (fe.40).
- The line drift of 124a:988.
- Spec 99, Spec 132 and Spec 126 were searched, not read whole.

### Operator ruling RR-0662 (2026-12-01; wins over every default and fold below where they differ)

Operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved". Item 2 answers QA: on web Email confirmed, Continue goes to /terms-accept?redirect=/subscribe (through the terms page, for now, until the RR-0594 server check exists); the fold text that says Continue goes straight to /subscribe with no terms hop is superseded; one test pins the target. Item b answers QB: the Password saved button keeps the label Search an address and its target is MAXBLD_POST_LOGIN. QC and QD keep their built defaults.

### Round 1 folds (grounder docs/reports/reviews/task-476/GROUNDER-PLAN.md; these change PLAN-476-v1 above and win where they differ)

Operator answers (RR-0661, verbatim: "All recommendations are approved for these", on the table of this plan's eight questions and the warning triangle): O1 the warning triangle joins the web icon list; Q1 Send a new link goes to Log in showing Confirm your email first; Q2 the mock's Check your email wording on both; Q3 Sending, a 30-second hold, then the spam-folder line; Q5 phone Password saved is served by the web page; Q7 Help Send is not on this card; Q8 the 30-second wait is one shared setting. Q4 and Q6 were approved as put, and the grounder found each in conflict with an earlier ruling (QA and QB below); they wait for the operator.

Orchestrator note on queue ids: task-484 registers MF-106 and MF-107, so task-486 takes MF-108, not MF-107 as fold 5 says.

1. Section 13 (Operator item and questions): replace the whole section with the answers. Sentence: "RR-0661 answered O1 and Q1 to Q8 (operator, verbatim, 2026-12-01: 'All recommendations are approved for these'). O1: the warning triangle joins the web icon list. Q1: Send a new link goes to Log in showing Confirm your email first. Q2: the mock's Check your email wording on both ('We sent a link to {email}. Open it on this device to finish.'). Q3: Sending, a 30-second hold, then the spam-folder line. Q4: see fold 3 (built default differs). Q5: phone Password saved is served by the web page. Q6: see fold 4. Q7: Help Send is not on this card and the orchestrator corrects card 9's Help Send pointer. Q8: the 30-second wait is one shared setting, auth.email_resend_wait_sec, a new key in _contracts.json and its phone mirror (the two 30 literals in sign-in.tsx and sign-up.tsx move to it); fe.47 stays OWED and is named in the dated note." Delete R7 and sections 9 lines for Q5 and Q8 as 'not built' defaults; keep them as 'ruled'.
2. Section 3 table and Commit 4: add "phone Password saved is served by the web page" (RR-0661 Q5) and in section 8 Walk, Phone: "the phone walk adds Forgot password opening the web page in the in-app browser, then Password saved shown there."
3. Q4 CONFLICT (RR-0661 Q4 terms step against RR-0588 and RR-0594). Section 13 Q4 and Commit 2: "Built default: Continue goes straight to /subscribe with no terms hop, held in one constant CONFIRMED_CONTINUE_TARGET; flipping it to /terms-accept?redirect=/subscribe is one line and one test. Today terms acceptance is recorded only by maxbldAcceptTermsAction at /terms-accept, the Create account box is client-only (LoginForm.tsx agreed state; maxbldSignUpAction takes no agreed value), and the RR-0594 server check at entry or checkout is not built; this card builds neither and names the gap (question QA)." Section 1 (Rules): "section 1 quotes RR-0588 and RR-0594 verbatim": RR-0588, MD:3034: "Those look terrible - let's put this on the sign-in and not have an addiitonal page.  Just add the one box - why would we have an additional page?"; RR-0594, MD:3065: "sounds good!". Add "RR-0544 1A governs only the sign-in landing, not the Email confirmed Continue."
4. Q6 CONFLICT (RR-0661 Q6 against RR-0544 1A). Section 3 Password saved row and section 13 Q6: "the Password saved button keeps the label Search an address and its target is MAXBLD_POST_LOGIN (host-policy.ts:139), so it lands on Account while the web lookup is off and moves back to /parcel-tool in the change that switches the lookup on (question QB)."
5. Commit 0: add "Queue id: task-476 keeps MF-105; task-484 takes MF-106; task-486 takes MF-107; their prereg-MF-nnn-1.json and docs/reports/panels/MF-nnn.json paths and Files lines are renumbered by their own cards; ~/Buildo-scratch/ids/MF-105 is claimed first (ids holds MF-100 to MF-104 today). The Next free id line moves by dated note and whichever lands last keeps the larger value." Also Commit 0: "Commit 0 writes the Acceptance criteria into the task file" (one criterion per state in section 3, plus the Files and DoD lines). Also: "the dark _layout.tsx screens go to the orchestrator as a new defect card" (section 0 premise 1 and section 9: the card is opened by the orchestrator; this lane creates none and no id is invented). Also section 14: replace the scenarios line with "no McTest scenarios.json row is owed (tests/e2e/scenarios.json holds path-keyed page_owners only and no route is added)."
6. Section 11 (shared files): replace with "Shared with task-480 and task-484: shared with task-484: .cursor/MCFRONTEND-QUEUE.md (every commit), docs/specs/02-web-admin/126_maxbld_surface_standard.md, 135_mcfrontend_decisions_register.md, 136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx; shared with task-480: .cursor/MCFRONTEND-QUEUE.md, 126, 99, staticIcons.tsx. Commits 0-4 build alongside both cards only after the ids are renumbered as in fold 5. Commits 5 and 6 wait for the folds of task-480 and task-484; edits to nav-by-route and web-landing.ui go in the last card to land, with the exception counts re-measured after the merge. staticIcons.tsx holds house, arrow, tick, bell, search, chevron and skip (task-480 adds clock); the FE-62 note lists those real names."
7. Files line (section 12 and the card): add plain repo paths src/tests/maxbld-resend.infra.test.ts (new file this plan creates) and scripts/surfaces/_schema/surface-rule-map.json (exists). Add to the plan text "scripts/surfaces/_schema/surface-rule-map.json is on the Files line" because a moved generator output would be refused otherwise. Do not add host-policy.logic.test.ts: "the maxbld callback tests build their own request with a maxbld.ca host header" in safe-redirect.logic.test.ts and host-policy.logic.test.ts is not edited.
8. Section 10 R1 and Commit 1 step 1: replace the R1 premise with "the client sends the PKCE challenge on resend; that the server honours it is UNVERIFIED (auth-js GoTrueClient.ts:2668-2692 reads the flow type pkce); the probe reads the resent link's host, path and ?code=, and the PKCE probe also records GoTrue's answer for an already-confirmed address." Add "if the probe forces the signInWithOtp fallback, the build stops and the template change is brought as a question (it sends the magic-link template, not Confirm signup)."
9. Proven cause of the broken phone resend (section 2 F9, section 10 R1, Commit 3, section 5 Commit 3): "the phone resend failed because it sent no emailRedirectTo (confirmEmail.ts:120, supabase.auth.resend({ type: 'signup', email }) while sign-up.tsx:43 passes maxbld://auth/confirm), so a resent link lands on the project Site URL." Test: confirmEmail.test.ts pins resend called with { type: 'signup', email, options: { emailRedirectTo: 'maxbld://auth/confirm' } }, red first (the bare shape at :154-158 flips). Export one EMAIL_CONFIRM_REDIRECT constant used by sign-up.tsx and confirmEmail.ts.
10. Section 10 risks: add "a resend invalidates the older link (auth-js helpers.ts:314 rewrites the code verifier on every resend); on the web the new expired page handles it; on the phone the older link shows the existing same-device page, wording unchanged (NOT BUILT list); confirmScreen.behaviour.test.tsx pins an exchange failing with a missing verifier."
11. Commit 1 (CB) and section 6 and section 5 Commit 1: "the expired branch runs only on an exact redirect match and never when an error param is present": after safeRedirectPath, the maxbld-host failed or missing code goes to /signup?state=expired only when the guarded redirect equals exactly /signup?state=confirmed or the old /terms-accept, and to /reset-password?state=expired when it equals exactly /set-password; a request carrying an OAuth error or error_description param keeps /login?error=oauth_callback_failed, so a Google failure is not caught by the Link expired branch; "an unrecognised redirect keeps /login?error=oauth_callback_failed" (named as not drawn here, since the card is the email-link states). "old confirm emails carry redirect=/terms-accept": success still lands on /terms-accept as today; failure of that exact target (no query, so not a Google redirect, which carries ?redirect=) goes to /signup?state=expired. Red tests in safe-redirect.logic.test.ts: crafted /signup?state=confirmed&x=, //evil and an unrecognised redirect do not branch; no redirect param and no error param keep today's behaviour; an OAuth error param is unchanged; the old /terms-accept target goes to expired.
12. Commit 1 (MA) and Commit 3 (phone) resend outcome, replacing "always returns sent" and "one outcome {ok:true} always": "a transport or 5xx failure returns code error, starts no hold and shows no spam line" (web shows the existing error.generic; phone keeps the built mapped text); every GoTrue answer for an address, rate limit included, reads sent. "a rate-limited resend reads sent and is logged": web logError(TAG, err, {stage:'resend'}) with err.code and err.status only, never the address; phone Sentry tags {layer:'auth', op:'resendSignupConfirmation', outcome:'rate-limited'}. New file src/tests/maxbld-resend.infra.test.ts forces a resend throw and asserts the error code, no raw message leak and no address in the log context; the rate limit test asserts sent plus a log call. Section 6 add: "the 30 s hold is a client convenience; GoTrue's per-address limits are the server bound (max_frequency and the hourly email_sent); the cloud values stay UNVERIFIED; no server counter is added on this card (question QD)." Section 5 and 6: the old phone words ('Too many attempts...', 'Confirmation email sent...') come from f1473bc95 and no ruling was found: "the old phone words were never ruled (f1473bc95)" and Q3 ruled the new spam line.
13. Commit 3 phone routing amendment (moved from commit 5): "Commit 3 carries the Spec 99 §5.3 amendment": in the parcel_tool arm a signed-in user on segments ['(auth)','confirm'] gets wait; every other (auth) segment keeps navigating; the arm list sentence '9 lead arms plus 3 MaxBLD arms' becomes plus 4; dated note M-246 cites RR-0661 and the panel; "the panel record in docs/reports/reviews/task-476 is the adversarial review" required by Spec 99 section 10 (WF1 amendment with adversarial review); "the confirm screen's Continue is the one named exception to AuthGate owning (auth) to (app)" (Spec 99 section 5.1). Tests in authGate.test.ts, red first: confirm with a user waits; "segments ['(auth)','sign-in'] still navigate to the Lookup"; root and onboarding still navigate; the arm sits inside lines 77-87 without rewording the text-pinned lines (schemas.test.ts, accountDeletion.coverage.test.ts). Commit 5 keeps the rest of the notes (126, 93, 13) only; commit 3 may not merge before the amendment.
14. Commit 2, banner and states: "the banner Resend is an inline link in the sentence line" with the triangle first; "the banner replaces the red error line and never sits with it"; "the spam line on the banner is a named addition to the frame" (Q3); "the banner draws the warning triangle from commit 2 (RR-0661 A3)": StaticIcon gains the one added name in staticIcons.tsx in commit 2 and the FE-62 dated note in 135 and regenerated 136 stay in commit 6 after the task-480 and task-484 folds; the phone banner uses lucide AlertTriangle so both platforms match; delete R7. "the sign-in banner with an empty email box takes focus and Resend waits for an address" (Send a new link opens Log in with state=unconfirmed; no new sentence).
15. Commit 2 and Commit 4, 44 px and haptics: "every new control reuses the 44 px classes link, quiet or textButton" (LoginForm.tsx:217-219, authPage.ts link and textButton); LoginForm.ui.test.tsx and the phone behaviour tests assert min-h-[44px] on Resend, Continue, Send a new link and Back to log in. "Send a new link and the sign-up Resend give a light haptic" (Continue keeps success haptic).
16. Commit 2, reset sent frame (web only; phone reset is the web page): "the reset Link sent frame gains Resend link and the spam line" (reset-password.html:274-281), reusing maxbldResetAction, held 30 s, label Sending…, one outcome per address; test in LoginForm.ui.test.tsx. Commit 2 Email confirmed state: "the signup page reads the session with a new getUser call" (the page reads only searchParams today); confirmed with no session falls back to the form.
17. Section 6 first bullet: "the unconfirmed banner ships only after the local-stack probe shows a wrong password reads Wrong email or password": probe is a red-first step before commit 2 and before the phone email_not_confirmed mapping; the cloud ordering stays UNVERIFIED and is said so.
18. Section 4 acceptance and section 6: "the sent, done and expired outcomes stay local state as a recorded deviation from fe.36" (LoginForm.tsx:134); new states stay on routes; the nav-by-route counts are re-measured; keep the Buildo sha pin and the no-digit lock. "fe.47 stays OWED and is named in the dated note" citing eng-std section 11 Cross-Layer.
19. Section 10 R6 and Commit 2: "the mock fills are replaced by report-no-fill and report-ok-fill as a dated departure from RR-0533" (mock fills #fbeceb and #e3f0e7, login.html:222 and :225, border matches report-no-ring); Spec 126 dated note cites frames 2 to 4; question QC.
20. Section 4 Acceptance: add "Maestro auth.yaml and sign-up.yaml are NOT RUN (no phone build is claimed, Spec 98 section 5); every existing testID on sign-in.tsx and sign-up.tsx is kept; the new phone states have Jest proof only." Keep the new maxbld-actions text free of FormData and form.get: "maxbld-actions.ts keeps no FormData, form.get or new signOut text" (readers maxbld-account-actions.infra.test.ts:248 and maxbld-account.security.test.ts); the file stays a use server module of async exports.

### Operator questions after round 1 (each default is built meanwhile)

QA. Terms step on web Email confirmed (RR-0661 Q4 approved it; RR-0588 said no additional terms page; RR-0594 said one server check, not yet built). Today only /terms-accept records acceptance; the Create account box records nothing. Built meanwhile: Continue goes straight to /subscribe with no terms hop, so a newly confirmed person has no recorded acceptance until the RR-0594 check exists. Option: Continue to /terms-accept?redirect=/subscribe (one line, one test).
QB. Password saved button (RR-0661 Q6 keeps Search an address; RR-0544 1A lands on Account while the web lookup is off). Built meanwhile: label Search an address, target MAXBLD_POST_LOGIN (Account now, /parcel-tool when the lookup switches on). Option: target /parcel-tool as built.
QC. The mock's banner and ok-mark fills (#fbeceb and #e3f0e7) are not tokens. Built meanwhile: report-no-fill and report-ok-fill, recorded as a dated departure. Option: add the two exact fills as tokens (web and phone).
QD. The new unauthenticated resend has only the 30 s client hold and GoTrue's own limits as bounds. Built meanwhile: no server counter, rate-limited sends logged. Option: a per-address and per-IP counter in the action.

Plan review round 1: 60 folded, 0 task, 6 ruling, 0 wontfix, 15 pile; grounder docs/reports/reviews/task-476/GROUNDER-PLAN.md; triage docs/reports/reviews/task-476/TRIAGE-PLAN.md
plan-compliance-inc-1-2#2 HIGH ruling RR-0662
plan-compliance-inc-1-2#3 MED folded a transport or 5xx f
plan-compliance-inc-1-2#4 MED folded the mock fills are r
plan-compliance-inc-1-2#5 MED folded the dark _layout.tsx
plan-compliance-mobile-90#1 HIGH folded every new control re
plan-compliance-mobile-90#4 MED folded the phone walk adds
plan-compliance-mobile-98#1 MED ruling RR-0662
plan-compliance-mobile-98#2 MED folded a transport or 5xx f
plan-compliance-mobile-98#4 MED folded the dark _layout.tsx
plan-compliance-mobile-98#5 MED folded Maestro auth.yaml an
plan-compliance-mobile-98#6 MED folded Commit 3 carries the
plan-compliance-mobile-99#1 HIGH folded Commit 3 carries the
plan-compliance-mobile-99#2 HIGH folded the panel record in
plan-compliance-mobile-99#3 HIGH folded the confirm screen's
plan-compliance-ms-1-2#1 HIGH ruling RR-0662
plan-compliance-ms-1-2#3 MED ruling RR-0662
plan-compliance-ms-1-2#4 MED folded the dark _layout.tsx
plan-compliance-plan-protocol#6 MED folded Commit 0 writes the
plan-compliance-surface-136#3 MED folded the sent, done and e
plan-compliance-surface-136#5 MED folded no McTest scenarios.
plan-compliance-surface-136#6 MED folded every new control re
plan-compliance-surface-136#7 MED folded an unrecognised redi
plan-engineering-eng-all#1 HIGH folded every new control re
plan-engineering-eng-all#2 HIGH folded src/tests/maxbld-res
plan-error-paths#1 HIGH folded an unrecognised redi
plan-error-paths#2 HIGH folded the PKCE probe also
plan-error-paths#3 MED folded a transport or 5xx f
plan-error-paths#4 MED folded the 30 s hold is a c
plan-error-paths#5 MED folded a rate-limited resen
plan-security#1 HIGH folded the 30 s hold is a c
plan-security#2 MED folded the unconfirmed bann
plan-ux#3 MED folded the unconfirmed bann
plan-ux#5 MED folded the banner draws the
plan-ux#6 MED folded a transport or 5xx f
integration#1 HIGH folded task-476 keeps MF-10
integration#2 HIGH folded shared with task-484
integration#3 MED folded staticIcons.tsx hold
integration#4 MED folded scripts/surfaces/_sc
integration#5 MED folded the maxbld callback
integration#6 MED folded maxbld-actions.ts ke
reality-check#1 HIGH folded the client sends the
reality-check#2 HIGH folded the phone resend fai
reality-check#3 HIGH folded a resend invalidates
reality-check#4 MED folded the unconfirmed bann
reality-check#5 MED folded the reset Link sent
reality-check#6 MED folded the spam line on the
reality-check#7 MED folded the banner Resend is
reality-check#9 MED folded old confirm emails c
reality-check#10 MED folded the sign-in banner w
reality-check#15 MED folded if the probe forces
regression#1 HIGH ruling RR-0662
regression#2 HIGH folded the expired branch r
regression#3 HIGH folded the old phone words
regression#5 HIGH folded segments ['(auth)','
regression#6 MED folded the sent, done and e
regression#7 MED folded fe.47 stays OWED and
regression#8 MED folded the banner draws the
regression#9 MED ruling RR-0662
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-01 (M-246, prior text kept; RR-0662 · task-476 · Backlog; operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved")

2026-12-01 taken on the board at lane launch (lane mcauth476, worktree /Users/brettpreston_macmini/Buildo-wt-mcauth476, branch wf2/mcauth476), RR-0240

2026-12-01 commit 0 (lane mcauth476, session 1): MF-105 queue row (RUNNING; Next free id MF-109 by dated note: MF-106 and MF-107 held by task-484, MF-108 by task-486, plan fold 5 and READ FIRST item 5), prereg-MF-105-1.json (round 221, claimed in ~/Buildo-scratch/ids/round-221; no by-law path, nothing moves; rules[] FE-18, FE-31, FE-36, FE-54, FE-61, FE-62) and the panel record docs/reports/panels/MF-105.json; MF-105 claimed in ~/Buildo-scratch/ids/MF-105; the acceptance criteria written by the backlog CLI (one per state of plan section 3, plus the Daylight/44 px and Files/DoD lines; plan fold 5); the launch context file docs/reports/reviews/task-476/context-r2.md lands with it. Rule quoted: Spec 126:72 "Queue row first. No McFrontend work starts without its row".

2026-12-01 probe record (plan fold 8 / section 10 R1 and fold 17; operator go RR-0664, verbatim "1. Go"; run by the orchestrator on the local McTest stack, 127.0.0.1:55321 with its mail catcher; raw steps ~/Buildo-scratch/lanes-20261201/mcauth476/PROBE-RESULTS.md and PROBE-RESULTS.json, token values redacted). Probe 1, the resent link: auth.resend({type:'signup', email, options:{emailRedirectTo}}) with the PKCE client answered no error and mailed the same link shape (a pkce_ token at /auth/v1/verify); following the resent link gave 303 to redirect_to with ?code=, so resend() honours PKCE and the signInWithOtp fallback is NOT needed (fold 8 condition not met; no template question). A resend kills the earlier link: the first link then gave error=access_denied, error_code=otp_expired, "Email link is invalid or has expired" in the query. Resend for an already confirmed address: no error and no mail (one generic outcome). An immediate second send: 429 over_email_send_rate_limit. Probe 2 (fold 17): an unconfirmed account with a WRONG password reads 400 invalid_credentials (the same as an unknown address) and with the RIGHT password 400 email_not_confirmed, so on the local stack "Confirm your email first." is told only to someone who knows the password and the banner may ship; the cloud GoTrue ordering stays UNVERIFIED. Limits, UNVERIFIED: both mails carried the stack's site URL as redirect_to (the sent emailRedirectTo is not on the local allow list), so the probe does NOT show whether resend carries an allow-listed emailRedirectTo nor what it does with none; the plan's tests pinning emailRedirectTo on the web resend (this commit) and the phone resend (commit 3) stay; whether GoTrue keeps the callback's ?redirect= when it appends otp_expired to an allow-listed redirect_to is UNVERIFIED.

2026-12-01 commit 1 (lane mcauth476, session 2): web server half. maxbld-recovery.ts gains the link targets (CONFIRM_LINK_TARGET /signup?state=confirmed, LEGACY_CONFIRM_LINK_TARGET /terms-accept, RESET_LINK_TARGET /set-password) and expiredLinkTarget (exact match only); maxbld-actions.ts sign-up links to Email confirmed and the new maxbldResendAction (type signup, the typed address, the confirm link; every GoTrue 4xx answer for an address, the 429 rate limit among them, reads sent and is logged with stage, code and status only; a throw, a 5xx or a transport failure reads error; MaxbldCode gains error); the callback on maxbld.ca sends a link that cannot sign in to /signup?state=expired or /reset-password?state=expired on an exact target only, never with an OAuth error param; auth.email_resend_wait_sec = 30 in _contracts.json with its two consumers (RESEND_WAIT_S in maxbld-auth.ts, the phone CONTRACTS mirror). Deviation D1 (named reason): fold 11 keeps the login error page for any error param; the probe showed an expired or superseded email link arrives with error=access_denied&error_code=otp_expired and no code, so error_code=otp_expired is the one error the expired branch takes (an OAuth error, error_description alone, or any other error_code keeps the login page); tests in safe-redirect.logic.test.ts. Red: a typecheck refusal for the new export (red-c1-types.out), then the related run with the resend action present (red-c1.out: 5 failed, contracts.infra.test.ts fails to load); green: this commit's hook run.

2026-12-01 commit 2 (lane mcauth476, session 2): web pages. web_login.content.json gains resend.link, confirmed.title, confirmed.body, confirmed.continue, and signup.sent.body takes the mock wording "We sent a link to {email}. Open it on this device to finish." (RR-0661 Q2; dated note in its $comment, prior wording kept there). maxbld-auth.ts: one closed parser initialAuthState(mode, state, signedIn) (login: unconfirmed; signup: confirmed only with a session, expired; reset: expired; anything else the form) and CONFIRMED_CONTINUE_TARGET '/terms-accept?redirect=/subscribe' (RR-0662 item 2). LoginForm (MaxBLD branch only; the Buildo sha pin unchanged): the unconfirmed answer or /login?state=unconfirmed shows the banner (report-no-fill, report-no-ring, 14/20) with an inline 44 px Resend link, replacing the red line; with an empty email box the box takes focus and Resend waits for an address. Resend on the banner, Check your email (secondary button above Back to log in) and the reset Link sent (maxbldResetAction again): the typed address only, "Sending…" (reset.busy) while sending, then held RESEND_WAIT_S seconds after every send (the sign-up and reset sends included), label unchanged and no digits, with the spam line; a failed send shows error.generic, starts no hold and no spam line. The status pages are redrawn to the mock: Email confirmed (ok-mark, Continue to CONFIRMED_CONTINUE_TARGET), Link expired (confirm: Send a new link to /login?state=unconfirmed, RR-0661 Q1; reset and the set-password expired outcome: to /reset-password; Back to log in), Password saved (ok-mark, Search an address to MAXBLD_POST_LOGIN, RR-0662 item b). The ok-mark is the tick of the web icon list in report-ok on report-ok-fill (fold 19 departure: the mock fills are not tokens). The signup page reads the session (getUser) only for state=confirmed; the login and reset-password pages pass their state; MaxbldAuthClient keys the form by mode and state. LoginForm is not a binding module in bindings.json, so the C-8 closed mapping does not judge its StaticIcon import (plan section 14 item resolved). Deviation D2 (named reason): the warning triangle of the banner (fold 14, "the banner draws the warning triangle from commit 2") needs src/components/surfaces/web/staticIcons.tsx, which task-480 (lane mcapp480, not yet folded on wf2/board) also changes; per the orchestrator's instruction the rest of commit 2 lands now and the triangle (the icon name, the banner icon and the render test) lands as commit 2b after task-480's fold. Red: red-c2.out (13 failed; the 375 px case then failed on the terms box's w-[22px] and was narrowed to widths over 343 px before green); green: this commit's hook run.

2026-12-01 commit 3 (lane mcauth476, session 2): phone logic. supabaseErrors.ts maps email_not_confirmed to "Confirm your email first." (fold 17 condition met on the local stack by the probe, RR-0664; the cloud ordering stays UNVERIFIED). confirmEmail.ts exports EMAIL_CONFIRM_REDIRECT 'maxbld://auth/confirm' (sign-up.tsx now imports it; fold 9) and RESEND_WAIT_S = CONTRACTS.auth.email_resend_wait_sec; resendSignupConfirmation passes emailRedirectTo (the proven cause of the broken phone resend; whether resend honours an allow-listed emailRedirectTo stays UNVERIFIED: the probe's mails carried the stack site URL, so the call shape is pinned by test), and every GoTrue 4xx answer for an address, the 429 rate limit among them, reads ok with the spam line "Not there? Check your spam folder." (Sentry tags only: layer auth, op resendSignupConfirmation, outcome rate-limited or refused); a 5xx, a transport failure or a throw keeps the mapped text with ok false (fold 12). decideAuthGateRoute: in the parcel_tool arm a signed-in person on ['(auth)','confirm'] waits; the Spec 99 §5.3 dated note (fold 13) lands in this commit (9 lead arms plus 4 MaxBLD arms; Continue is the one named exception to §5.1; the task-476 plan review is the §10 adversarial review). signUp.behaviour.test.tsx's confirmEmail mock now spreads the real module so the moved constant keeps its value. Red: red-c3-phone.out (phone Jest on the HEAD code, 7 failed; the phone tests are not in the pre-commit related run); green: green-c3-phone.out (9 suites, 244 passed, incl. schemas, accountDeletion.coverage, signIn and signUp behaviour, spec99 mandates, daylightApp) and this commit's hook run.

2026-12-01 Files line gains docs/reports/generated/rule-lists-by-kind.md (orchestrator decision, basis RR-0570, same as task-484 in 6a566ea8e): the Spec 99 note in commit 3 and the Spec 136 regeneration in commit 6 move that generated page.

2026-12-01 commit 4 (lane mcauth476, session 3): phone screens. authPage.ts gains banner, bannerIcon, bannerBody, bannerText, linkHeld and okMark (report-no-ring on report-no-fill, report-ok-fill; fold 19 departure: the mock fills are not tokens) and AUTH_HEX warn and ok (the report-no and report-ok twins). sign-in.tsx: the email_not_confirmed answer, or the route param state=unconfirmed, shows the banner above the boxes (lucide AlertTriangle, "Confirm your email first." and an inline 44 px Resend link) in place of the red line, never with it; the boxes and the password stay on that answer. Resend sends to the typed address only (an empty box takes focus and nothing is sent), reads Sending…, gives a light haptic (src/lib/haptics.ts lightImpact), then is held RESEND_WAIT_S with the spam line under the banner, label unchanged and no digits; a failed send shows its line, starts no hold and no spam line. sign-up.tsx: Check your email keeps the mock words; Resend link is held RESEND_WAIT_S after every send, the sign-up send included, Sending… and a light haptic; a good send adds no second spam line (the Not there? line is drawn); a failed send shows its line in the error colour and starts no hold. Both SMS code waits read RESEND_WAIT_S (RR-0661 Q8: the two 30 literals). confirm.tsx: a good link draws Email confirmed (the 48 round ok-mark with the lucide Check, "Email confirmed", "Your account is ready.", Continue: success haptic, router.replace to MAXBLD_LOOKUP_ROUTE; AuthGate waits there since commit 3); Link expired gains the primary Send a new link (light haptic, router.replace to /(auth)/sign-in?state=unconfirmed, RR-0661 Q1) above Back to log in; the same-device page is unchanged. Phone Password saved is the web page (RR-0661 Q5; nothing built here). New mobile/__tests__/confirmScreen.behaviour.test.tsx; signIn and signUp behaviour tests gain the banner, Resend, hold, failure and SMS-wait cases (the old signup-resend-message-after-success assertion is replaced: a good send now holds instead). Red: red-c4-phone.out (phone Jest on the commit 3 code, 12 failed, 57 passed); green: green-c4-phone.out (10 suites, 259 passed: the three behaviour suites, useAuth, confirmEmail, authGate, daylightApp, spec99 mandates, schemas, accountDeletion.coverage). Phone typecheck: one error, in app/(app)/_layout.tsx:27 (expo-router/js-tabs), a file this card does not touch; the shared mobile/node_modules holds expo-router 6.0.23 against package.json ~58.0.33 (typecheck-c4-phone.out), so the station's mobile-typecheck result is UNVERIFIED here. Maestro is NOT RUN and no phone build is claimed.

Dated note 2026-12-01 (M-246, prior text kept; RR-0664 · task-476 · Backlog; operator, verbatim: "why is this protected? What are you talking about. approved")

2026-12-01 commit 2b (lane mcauth476, session 4; after the board merge 37eb5f9f7 brought task-480's fold in): the web banner's warning triangle (fold 14, RR-0661 O1; READ FIRST item 4). staticIcons.tsx (as task-480 left it, with clock) gains one name, warning: the mock's own shape (small-pages-v8 login.html:318, viewBox 0 0 24 24, stroke 1.75, path M12 3L2 21h20zM12 10v5M12 18v.01), drawn in currentColor and aria-hidden like the rest of the closed list. LoginForm.tsx draws it first in the banner (h-[18px] w-[18px], mt-[2px], text-report-no: the mock's .banner > svg colour var(--err), login.html:223). The phone banner already draws lucide AlertTriangle (commit 4). Test: LoginForm.ui.test.tsx (the banner's first child is the warning icon, aria-hidden, text-report-no, the mock's viewBox and path). web-landing.ui.test.tsx (its unknown-icon throw) is not edited: it is shared with task-484, whose fold has not landed (fold 6). The FE-62 dated note in Spec 135 and regenerated Spec 136 stay in commit 6. Red: red-c2b.out; green: green-c2b.out (lane folder).

2026-12-01 commit 4b (lane mcauth476, session 4): with mobile/node_modules linked to the board's install (expo-router 58.0.33, react-native 0.88.1), the phone typecheck no longer reports app/(app)/_layout.tsx and instead reports two errors in this card's own sign-in.tsx (commit 4): useRef<TextInput> is not the instance type on react-native 0.88 (TS2339 'focus' at :177, TS2322 at :333). The ref is typed ComponentRef<typeof TextInput> (the installed instance type, TextInputInstance on 0.88); no behaviour change. Red: typecheck-s4-phone.out (2 errors); green: typecheck-s4-phone-fixed.out (exit 0) and green-s4-phone.out (5 phone suites, 113 passed) (lane folder).

2026-12-01 commit 5a (lane mcauth476, session 4): the part of plan commit 5 that does not touch a task-484 file, as its own commit. Plan commit 5 waits for the folds because 126 and 99 are shared (plan section 4 commit 5, fold 6); Spec 93 and Spec 13 are on no open card's Files line but this one (task-474 and task-479, which name them, are BUILT), so their dated notes land now: Spec 93 §4 (the phone email states: Log in banner and Resend, Check your email, Email confirmed, Send a new link; the OTP waits read the shared contract value), Spec 93 §8.1 (the resend carries EMAIL_CONFIRM_REDIRECT; one outcome per address), Spec 13 §3.3 (the link targets, the maxbld.ca callback Link expired branch with deviation D1, maxbldResendAction). Left for commit 5 after task-484's fold: the Spec 126 §11b.3 web_login and §11b.7 W2 notes and the MF-105 row to BUILT. Commit 6 (FE-62 note in 135, regenerated 136, surface-rule-map.json if its --check moves, nav-by-route and web-landing.ui re-measured) waits whole for task-484. Docs only: no test owed (the related run skips); rule-lists page --check and the Spec 136 generator --check stay current.

2026-12-02 commit 5 (lane mcauth476, session 5; RR-0696 item 2 "2y": the last two commits land now without task-484's fold; board commit 869a03beb merged first as f89c2233c, no task-484 work): the Spec 126 dated notes. §11b.3 web_login: the email states of Small Pages v8 login.html frames 2 to 4 on the MaxBLD branch of LoginForm (initialAuthState, the banner with the warning triangle and inline Resend, the RESEND_WAIT_S hold from auth.email_resend_wait_sec, Email confirmed, Link expired, Password saved; fold 19 token departure). §11b.7 W2: W2's routes on maxbld.ca and its email states, one wording and one rule set with A1. Inserted by notes5.mjs (fixed anchors). .cursor/MCFRONTEND-QUEUE.md is not touched: the orchestrator moves the MF-105 status line at the fold (validated decision 4, ~/Buildo-scratch/lanes-20261202/VALIDATION-TEN-DECISIONS-20261202.md). Docs only: no test owed; rule-lists page --check and the Spec 136 generator --check stay current.

2026-12-02 Files line gains docs/specs/00-architecture/00_system_map.md (lane mcauth476, session 5; the orchestrator's instruction for a generated output of the lane's own change): the Spec 126 §11b.3 note of commit 5 names its locks (src/tests/LoginForm.ui.test.tsx, src/tests/safe-redirect.logic.test.ts), and the generated system map lists the tests a spec names, so its Spec 126 row moves by those two paths; the pre-commit system-map drift lock (src/tests/system-map.infra.test.ts) refused commit 5 without it (refused-c5-1.out in the lane folder). Regenerated with npm run system-map (node scripts/generate-system-map.mjs): one line.

2026-12-02 commit 6 (lane mcauth476, session 5; RR-0696 item 2 "2y"): the FE-62 dated note in Spec 135 (N1 gains warning, the Small Pages v8 banner triangle, drawn by the MaxBLD Log in banner of LoginForm only; the list now holds house, arrow, tick, bell, search, chevron, skip, clock, warning; lock src/tests/LoginForm.ui.test.tsx), inserted by notes6.mjs (fixed anchor). Regenerated: Spec 136 (node scripts/surfaces/generate-surface-handbook.mjs --write: the FE-62 entry gains the lock and +2 dated notes; 62 rules), the system map (one line, the Spec 135 row gains the lock). Unchanged after regeneration: scripts/surfaces/_schema/surface-rule-map.json and docs/reports/generated/rule-lists-by-kind.md (page --check current). nav-by-route.logic.test.ts and web-landing.ui.test.tsx are not edited (no check moved). Docs only.

2026-12-02 round 1 fix (lane mcauth476, session 6; grounder Hazel-Rule-N2, out-code-review-p3#1 CONFIRMED, FIX-LIST.md): LoginForm.tsx handleResend clears resendSent on a non-sent answer and in its catch (line-neutral: the one-line else and catch forms), so a failed resend after a good send shows the generic line and no spam line (acceptance criterion 2). Tests: LoginForm.ui.test.tsx gains two cases (Log in banner; Check your email after the sign-up send), red first on the old code. The seven other confirmed findings are wontfix by the grounder's outcomes. The MF-105 status line is moved by the orchestrator at the fold.

2026-12-02 AC #5 (Link expired), dated note: the round 1 output grounder (Hazel-Rule-N2) ruled that deviation D1 stands as built: an email link arriving with error_code=otp_expired on an exact link target takes the Link expired branch (src/app/auth/callback/route.ts), every other error param keeps /login?error=oauth_callback_failed. This is an orchestrator reading of the grounder's ruling, not an operator ruling.

2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 1 fixed, 0 task, 0 ruling, 7 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcauth476/grounder-r1/GROUNDER.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcauth476/grounder-r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 5 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcauth476/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcauth476/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
