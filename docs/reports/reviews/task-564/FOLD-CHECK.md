Grounder: Plan-Grounder-K6
Lane: mcchips564
Checked by: Plan-Grounder-K6
Read: PLAN-564-v2.txt (62,531 bytes, whole; equal to the card's plan section apart from the final newline) against my GROUNDER-PLAN.md, the design rulings D1 to D7 and the lock ruling, a diff against PLAN-564-v1.txt, TRIAGE-PLAN.md (41 lines, ids equal my 41 CONFIRMED ids), the dated 2026-12-23 notes on task-564, task-544, task-565 and task-572, and every cite of my verdicts re-read at board head 6e547fe20 (all hold). Precedents read: task-557 FOLD-CHECK.md and GROUNDER-PLAN-2.md.
Findings, one line per CONFIRMED id with its v2 line. REJECTED and not folded, correctly absent from the plan: the 23 REJECTED ids (no closeDetail edit comes from a rejected finding, no Reanimated spring, no factories, no scripts/ boundary split, no schema edit, no zero-row hint copy, no all-zero copy).
plan-compliance-agents-s5-1to3#1 v2:490-496. #2 v2:162-167, 280.
plan-compliance-agents-s7-s11#1 v2:162-167, 519-523. #2 v2:160-161, 281. #3 v2:200-201. #5 v2:14.
plan-compliance-inc-1#1 v2:165. #3 v2:350-354.
plan-compliance-mobile-90#1 v2:520. 
plan-compliance-mobile-98#1 v2:166-167. #3 v2:350-354, 515.
plan-compliance-mobile-99#1 v2:521. #3 v2:509.
plan-compliance-ms-1#1 v2:468, 162-166. #2 v2:218. #4 v2:180, 530.
plan-compliance-plan-protocol#1 v2:186-188. #3 v2:160, 281.
plan-compliance-surface-136#1 v2:162-167, 519-523. #4 v2:180, 530.
plan-engineering-eng-all#7 v2:486.
plan-error-paths#2 v2:143, 283.
plan-ux#1 v2:172, 503. #2 v2:143-144. #3 v2:167. #6 v2:186.
integration#1 v2:92-93, 272, 320. integration#2 v2:503-506. integration#3 v2:503-505, 262. integration#4 v2:506. integration#5 v2:266, 508. integration#6 v2:92.
reality-check#1 v2:161. reality-check#2 v2:172, 503. reality-check#3 v2:101-107, 507. reality-check#4 v2:173-174. reality-check#5 v2:198-199.
regression#1 v2:209-213, 288. regression#2 v2:101-107, 274. regression#3 v2:344-348. regression#4 v2:267, 298.
Each design ruling is truly folded, not only mentioned:
- Lock (D-lock): Icon Lock node on a locked chip with count above 0, keyed only on counts[i].locked, hint kept (v2:162-167); T14 asserts one Icon child with icon Lock and aria-hidden, and no icon for an unlocked view (v2:280); T20 checks every Icon name is in ICONS; section 14 item 1 is a ruled reversal with its undo (v2:519-523); M6 records the difference from the mock chip.
- D1: chipSelected is the only place the pressed chip is decided, with the default (first chip with count above 0) and the count check (v2:142-146); closeDetail is NOT edited (v2:180); T17 is renamed interim; the tests assert Button props and order, not the ScrollView (v2:262); the hand-over is in section 13 and in the task-565 note.
- D2: the six entries are deleted in C1 (v2:101-107); T6b re-pins report-page.logic.test.ts:2193 (v2:272, 320), section 7 carries the dated prior pin; the task-544 note is named (decision RR-1336) and exists on that card; T8 carries the dated comment.
- D3: zero is count === 0 whatever the lock, no hint and no icon (v2:160-161); T15 flipped (v2:281); the failure-path row absent line agrees; section 14 item 10 replaces the scope ruling sentence.
- D4: suite row naming src/tests/surfaces/report-failure.logic.test.ts, C5 own commit, T22 asserts suite_files and no notbuilt (v2:209-213, 288); the card note replacing AC 9 exists.
- D5: section 13 says M2 does not cover the chip row and names task-565 and task-572 (v2:506); no chips golden is added.
- D6: changed-line check after each generator run in C1, C2 and C3 (v2:344-348) and in step 4 of the process; T2 and T4 run on the unedited tree and kept as c2-survive-green.txt, T2 holds the 57-key count (v2:267, 298).
- Also folded: step 11 additions (v2:490-496); T1 pinned to MODEL_ROWS less the existing house (v2:266); the M2 re-point step (v2:350-354); catRow min-w-full justify-center (v2:186); the counted manifest read (v2:218); the self-skeptical list in step 7 (v2:486); the provider reason (v2:14); the section 13 owners for the timing re-pin and the loader length.
Other checks: nothing unrelated changed against v1 that needs a ruling. The v1 to v2 diff is the folded items, the head line (195f4d28c, code unchanged since 90e2a41a5), the size rows (about 128,000 expected, 163,000 high, 111,100 running total before the reserve, under 185,000), T6b and the changed T-table rows, and four reader lines that now name the proof row and MODEL_ROWS. The Files line in the card is unchanged. The form lines are intact: the Known traps line (v2:233) and the 15 trap lines, the seven failure-path labels (null, link expired, request fails, row absent, user not entitled, Reduce Motion, read error), the Database line (v2:62), Ids claimed: MF-152 (v2:64), checklist A to F with a result line on every item, no line in the plan that starts with Files and a colon, the Standard line alone on its own line in the Description, and one Files line in the Description.
Acceptance lines: nothing settles for less than a card acceptance line. AC 7 and AC 13 are met as written (Icon Lock, word and lock, zero dimmed and disabled, locked pressable, no row without counts, no tree in the loading branch). AC 9 is met by a suite row instead of a repoint, a recorded and reversible departure with its dated card note. AC 12 is met. AC 2 stays not applicable with the run still made.
Not blocking, noted: (1) decision RR-1336 is cited by the plan and the three board notes; I could not confirm that id in the repo, so the orchestrator should confirm it is the id of the accepted design rulings. (2) Plan section 0 says the plan review file counts 41 CONFIRMED and 23 REJECTED, which matches. (3) The plan states the golden move set, the 57 keys and the E-GAP figures as expected, and says so in section 15.
Verdict: PASS
Plan: task-564 sha256:0ac2a7bf9e7d
