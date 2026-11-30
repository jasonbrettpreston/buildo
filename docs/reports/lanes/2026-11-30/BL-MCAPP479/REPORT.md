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
