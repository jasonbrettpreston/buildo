# BL-MCAPP479 REPORT (stage 1, close: task-479 BUILT for the first half of the card; the later half is MF-103-2 under the same queue row)

Status line (Spec 137 rule 3): task-479 BUILT (plan PLAN-479-phone-now commits 0-6, RR-0605 items 2 and 3, RR-0612 item 5); MF-103 stays RUNNING
for its later half (prereg MF-103-2: Opening page, icon, splash image, descriptor and census refresh).

## Work commits (wf2/mcapp479, all through the real hooks)
dacc1fa28 RR-0612 item 5: Google and Apple on Create account wait for the terms box (ruled departure D11)
eba92cc28 its tests (landed: the pre-commit hook runs no phone tests, so the red attempt was not refused)
8215b6f1f, 696ef33ce, af406e200, 4a339f119, 9c7c00e84 (session 3); 04735b7bc, 28c2d877c, 4c421cfc3, 91b862414, d6ef93a77 (session 2);
2336bb62d, f908f285d, 89e44ea06, 81f5bdb16 (session 1). The closing commit carries the records only.

## Output review (round 1, no fix round)
Lens code-review on the whole-task diff (base 7058e77cb, tip dacc1fa28, 41 files with docs/reports/generated/rule-lists-by-kind.md, 4 chunks, context-r4.md; chunk 1 re-made and re-run after the first close attempt was refused for leaving that generated page out), run from the board by the
orchestrator (RR-0612 item 1; the permission system refused it to the lane). Grounder Cairn-Ground-O479 (not the lane, not the orchestrator):
18 findings, 9 CONFIRMED (3 LOW, 6 NIT, all pile), 9 REJECTED; no CRITICAL, HIGH or MED stands. GROUNDER.md and TRIAGE.md copied unedited.
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile.

## Proven and not proven
- Phone tests for eba92cc28 and dacc1fa28 were NOT run by any hook (the pre-commit related run takes src/ and scripts/ only). The grounder read
  the new case and rules it fails on the old code and passes on the new: UNVERIFIED by a run; it proves at the push station (pre-push mobile-tests).
  Phone typecheck 0 (proof/typecheck-10.out). Earlier commits: red/green in proof/red-N.out, green-N.out (session 3 ran them in mobile).
- The iOS launch screen stays the system white until the splash image lands (expo-splash-screen 58.0.15 writes the colour only with an image;
  RR-0575 (a), the later half). Android takes the paper colour.
- Current-checks at the close: proof/current-checks-close.out.

## Owed to the later half (MF-103-2, ruled by the orchestrator and grounder: not this commit set)
- scripts/surfaces/platform_shared/F10/surfaces/overlay_account_linking_sheet.descriptor.json and its census copy
  scripts/surfaces/_schema/census/mobile-product.json: checks[].why ":149 The parent holds linkingExpectedEmail" (now held by
  mobile/src/hooks/useProviderSignIn.ts:68); outputs.why says the linkIdentity call lives in the parent screen (now the hook); the evidence
  pointers sign-in.tsx:164-190 and :194-227 point at moved lines; plus the plan-stage integration#7 family (dark_mode hardcoded fields, button
  texts, cites: 39 census rows, four descriptors) and the generated 127-surface-registry.md / 127-surface-review-queue.md. QUESTIONS-RULED q4 A.
- The Opening page, the icon artwork, the splash image.

## Owed to the operator
- Pictures needing a finger (no tap driver on this Mac): Email confirmed on the phone (one tap on the system "Open in MaxBLD?" prompt); Log in
  scrolled to (c) MaxBLD and password-too-short typed; the keyboard on Create account; Apple's own button after an unticked tap.
- The shelf shot: needs a test-stack account WITH a plan (none made; no database writes).
- One value not on the 9B table: the mock's wrong-password box heights 52 and 48 (content height), built 50 and 50.

## Records
Task notes (CLI), Final Summary with the round line, references to REPORT.md, GROUNDER.md, TRIAGE.md here; pictures/INDEX.md (pairs 1-9).

STATUS: done for this card's first half (task-479 BUILT); phone tests prove at the push station; later half owed under MF-103-2

## Session 5 (2026-11-30): fix after the close (station FAILED on efc75e012)
Cause: Create account (this card) added two terms links as Text with onPress and no role (NAV-2) and an error-line state errorTarget whose
'terms' value picks JSX, so the submit's literal setErrorTarget calls read as NAV-1; the five unexplained findings also failed RED #29/#30 and T11.
- NAV-2 x2 (signup-terms-terms, signup-terms-privacy): FIXED in the page, accessibilityRole="link" (fe.36 "a navigating pressable has a role and a name";
  precedent: signup-different-email in the same file).
- NAV-1 setErrorTarget('fields') x2 and ('password') x1 on Pressable#signup-submit: not navigation; two `disclosure` entries, audit 24 (OK-status "result of a
  submit, not a page"), form of the task-456 X6 entry; T11 now [17, 21, 24] with prior title/value kept as text.
- New real-file case: the terms links carry the role; removing it is reported (NAV-2).
Commits: f1b2cd30b (Files lines + RUNNING), 86141b4bd (fix + lock), a171b127d (Final Summary round 1 line -> grounder/r1/), c53db3d72 (round 2 inputs),
7370bffb2 (chunk 1 re-made). Red proof/red-fix-r2.out, green proof/green-fix-r2.out, phone typecheck proof/typecheck-fix-r2.out (0).
Round 2 inputs: context-r5.md, in-out-code-review-p1..p5.txt (42 paths, base 7058e77cb). Orchestrator runs the lens; grounder owed.
Fifth station failure: src/tests/streetview-key.infra.test.ts found Google API key strings in two git-ignored, untracked plist files in this worktree
(mobile/GoogleService-Info.plist, mobile/ios/MaxBLD/GoogleService-Info.plist); not a change of this card; not touched (key-holding files).
STATUS: fix landed, task RUNNING, round 2 review owed (orchestrator), grounder owed, station owed

## Session 5 close (2026-11-30)
Round 2: the orchestrator ran the code-review lens on p1..p5 (RR-0612 item 1): 28 findings; separate grounder: 12 CONFIRMED (4 LOW, 8 NIT, all pile),
16 REJECTED (both HIGHs and all three MEDs rejected); no code change. The two NAV entries ruled right (disclosure, audit 24; RR-0615 left it to the ruling).
GROUNDER.md (sha256 ddea19de4bce) and TRIAGE.md (9cc5cf8cae32) copied unedited. Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile.
The two plist files were moved out of the worktree, unopened, on RR-0615 to held-plist/ (README there has the restore commands).
Current-checks at the close: proof/current-checks-close-r2.out (all rc=0).
STATUS: task-479 BUILT (first half); station owed (orchestrator)

## Session 5, fix after the round-2 close (2026-11-30)
Station on 65ec7398a failed at mobile-tests (1 of 1220): the footer case's getByRole('link', { name: 'Terms of Service' }) found two links after the
NAV fix. Same name and same destination is no fault (no rule found; fe.36 asks a role and a name), so the query was ambiguous: the case takes each
footer link by its id auth-footer-<page> and pins role and name (428d54524, test only, same line). Whole phone set 79 suites, 1220 tests passed
(proof/phone-all-fix-r3.out). Station PASS on 428d54524 (run by the orchestrator), STATION.pass committed a6bdaef61 (test-only form, task-470).
STATUS: task-479 BUILT (first half)
Close check gap (noted for task-483, the later tooling task): check-lane-close numbers a test-only re-close (STATION.pass after the round-2 close) as a new
round and refused the close without a "Review round 3" line. On the orchestrator's decision (pre-approved-decisions rule, logged for the operator), the
Final Summary carries that line, preceded by a sentence that no third review round ran and the rulings are round 2's.
