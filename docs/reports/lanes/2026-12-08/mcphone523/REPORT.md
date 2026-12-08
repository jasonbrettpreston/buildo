# REPORT — lane mcphone523, task-523 (MF-128), stage 1 — PARTIAL (handed back near the context limit)

STATUS: RUNNING — commit 0, C1 and C2 landed through the real hooks; the Account commit (C3+C4), C5, the output review and the grounder are owed. Resume from NEXT.md.

## Commits (branch wf2/mcphone523, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone523)
- 9117ea584 commit 0: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-128-1.json (round 259, claimed ~/Buildo-scratch/ids/round-259) alone with the card
  file. Needed because the first C1 attempt was refused by the commit-msg gate (FAIL:C:no-rules, FAIL:P:no-record). The card's Files line gained the
  two commit 0 paths the plan left off (prereg, docs/reports/panels/MF-128.json) through the backlog CLI (check-task-files refused without them).
- b8f752df5 C1 search, phone and web: closed box shadow-report-small, open box shadow-report-card (the LinkingContext render cause); a guard test over every
  key; lockup gap 2; the reports-left pill above the estimate line (phone) / last in the column (web), drawn also with the drop-down open; Spec 100 notes;
  panel record MF-128.json; context-r3.md committed. Red: docs/reports/red-evidence/MF-128/search-red.txt.
- 2af3646d0 C2 splash and Connecting: brand-images splash geometry (gap 2 pt, tagline 12/16, BLD 900), splash-lockup.png regenerated
  (sha256 238e8b7f6f7d7cc0b20abb086f3a3c713f1531ccd570f8d454b3cdb4b02af1e8; icon/adaptive unchanged), OPENING_LOCKUP (mt-36 wordmark, 12/16 tagline, 13/20
  Connecting), loading state edges {} and bottom padding 0. Red: docs/reports/red-evidence/MF-128/opening-red.txt.

## Departures and findings to note
- Pill class = the plan's string plus `border` (mock .count draws a 1 px line; without a border width no edge shows).
- Three pins the plan's grep list missed, re-pinned with dated comments: parcelScreens MF-58 legal-line case; openingScreens six-situations margins;
  brand-images (f) planted wide tagline 305.83 -> 298.
- Step 0 (simulator and browser screens) not done: UNVERIFIED. The 375 simulator baseline check of AC #5 is UNVERIFIED (the Chromium hand-off measure is 0.0 pt).
- No queue row MF-128 exists in .cursor/MCFRONTEND-QUEUE.md (the card notes say it is written at launch); not written by this lane (orchestrator's row).

## Evidence
Phone red/green: red-c1-phone.out, green-c1-phone.out, red-c2-phone.out, green-c2-phone.out (lane dir); root: red-c1.out, red-c2.out, green-c1.out,
green-c2.out, commit0.out. Station on 2af3646d0: station-c2.out.

- Station result: STATION PASS 2af3646d0 at 2026-12-08T01:24:45Z (pass file ~/Buildo-scratch/push-station/pass/2af3646d04e56ea95cd7949ef98aeed1aec9ac1a.pass; every step rc=0). SUITE.lock free.

# Stage 2 (2026-12-08) — STOPPED BEFORE THE OUTPUT REVIEW: the review diff is over the size bound

## Commits (through the real hooks)
- d413d0252 the Account commit (C3 + C4 as one). Red: docs/reports/red-evidence/MF-128/account-red.txt, web-account-red.txt (lane copies
  red-acct-phone.out, red-acct.out); green: green-acct.out (hook), green-acct-phone.out (phone jest, 8 suites, 136 passed).
- dc4178e5f C5 (web tab title, the ink terms box, the Terms and Privacy list bullets, Spec 117 dated note, card notes). Red: web-red.txt
  (red-c5.out); green: green-c5.out.
- Station on dc4178e5f: STATION PASS (station-c5.out; pass file ~/Buildo-scratch/push-station/pass/dc4178e5fd9f2a9d84123c187b625fd5a9c1a9c3.pass; every step rc=0). Current-checks: current-checks-dc4178e5f.txt (all rc=0).

## Review size (Spec 137 7.1: about 80,000 characters of diff per part, two parts at most; card Size section: over that, the once-per-card
size ruling in the RR-0916 form, not a third part)
- `check-lane-close.mjs --review-diff task-523`: 251,596 characters, 57 files (review.diff in this folder).
- Part 1 (C1, C2; files only in it): 77,193. Part 2 (Account commit, C5; files only in it): 156,562. Files in both: 17,576.
- Part 2 is about twice the bound, so per the brief the output review was NOT run; a size ruling is owed (or a split the orchestrator names).
  The largest part-2 files: accountScreens.golden.test.ts 12,056; census/mobile-product.json 8,864; mobile_parcel_account.descriptor.json 8,848;
  AccountBinding.tsx 7,996; web-account.logic.test.ts 7,590; static-page.schema.json 7,186; generated mobile_parcel_account.json 6,822.

## Departures for the output grounder (stage 1's three kept: the pill class gains border; three missed pins re-pinned; Step 0 not done)
1. The partial phone golden (plan_only) is a past_due plan_only: SV-SBIND refuses a content key no golden uses and account.past_due has no state.
2. The Tracked Lots value is a direct contract ref (contract_parcels_tracked.count), no "{count}" content key.
3. Link rows: min-h-[44px] with py-[14px] (52 tall) so C-9m's one listed token holds.
4. The 24 gap under the payment-failed notice is -mb-2 on the Account's error notice class (the failed notice takes it too).
5. AccountSituation's email, trackedCount, pastDue are optional, so delete-account.tsx (not on the Files line) is unchanged.
6. countTrackedLots runs in every web state that reaches the plan read (empty and miss too; no row drawn there).
7. The button field is named `appearance`, not `look`: web-daylight (FE-61) refuses any "look" key in the schema or table.
8. The Files line gained three generated paths through the CLI: scripts/steps/_schema/src-sql-ledger.json and
   docs/reference/maxbld-report-field-inventory.md/.json (check-task-files refused without them).
9. accountProblems (phone golden test) accepts the declared derived name email; the plan-only "no notice" case now allows only past_due.
10. C5 terms box: built by hand (the plan's conditional branch) on the walk's evidence of the blue box; Step 0 not run. The tick uses
    text-report-card (white) because FE-61 refuses text-white. The layout title test reads the layout source (next/font cannot load in the runner).
11. No new red case for the unticked-submit refusal (LoginForm.tsx:190-191, unchanged).

## Protected paths changed by stage 2 commits (frontend): scripts/surfaces/_schema/static-page.json, static-page.schema.json, census shards,
screen-checks.mjs, the three descriptors and two content files, mobile/src/components/surfaces/*, mobile/src/generated/surfaces/mobile_parcel_account.json,
src/components/surfaces/web/StaticBinding.tsx, the goldens, docs/reports/generated/127-*.md, docs/specs/00-architecture/117_maxbld_brand.md.

## UNVERIFIED
- Every screen on the simulator and in a browser (Step 0): the Account at 375 and tablet, the billing rows' label-left/chevron-right layout
  (Mantine inner span classes), the terms box in Safari and Chrome, the list markers, the tab title.
- The walk database lacks migration 335, so the Tracked Lots row will be absent on the walk machine (card "What is NOT built here").

# Stage 3 (2026-12-08) — STOPPED AGAIN BEFORE THE OUTPUT REVIEW: cut at the commit lines, part 2 does not fit under the 200,000 ceiling

STATUS: RUNNING — no lens ran, nothing fixed, no grounder owed yet. Size question back to the orchestrator.

## Done
- Card notes through the backlog CLI (two dated notes): RR-0920 part (a) verbatim with the measured figures, and one list of every departure of all stages
  (lane copies note-s3.txt sha256 4c6c499be826..., note-s3b.txt 5ca94d2b547f...). The list also corrects the Account commit card note's departure (3):
  the link rows are min-h-[44px] py-[14px] in the code and goldens (accountScreens.golden.test.ts:52 accepts 44 and 48 only), not min-h-[52px] as that note said.
- context-r4.md generated by backlog-brief.mjs (sha256 cf0b3fea2be9...).
- 9ecf93cda records commit (card + context-r4, the bcc5b45e0 form; real hooks, GATE OK; commit-s3.out). Review diff unchanged by it: 251,596 characters, 57 files.
- Current-checks on 9ecf93cda: all rc=0 (current-checks-9ecf93cda.txt).

## The numbers (lens-code-review.md template + context-r4 selected sections = 49,991 fixed characters; ceiling 200,000, RR-0716)
- Material: files only in part 1 (C1, C2; prereg of commit 0 counted here) 77,193; only in part 2 (Account commit, C5) 156,562; in both 17,576.
- Cut at the commit lines, shared files in part 1: part 1 about 142,000, part 2 about 209,400 (material 156,562 + 49,991 fixed = 206,553 before stamp/head). OVER.
- Cut at the commit lines, shared files in part 2: part 1 about 124,400, part 2 about 226,900. OVER.
- Not the plan's cut (measured only): lens-input's own two-chunk cut at file boundaries in diff order: about 186,800 and 170,100, both under the ceiling.
- (The card's stop note quotes 48,992 fixed: measured before the stop note itself was added to the card, which grew the context by 999.)
- Two-part cut at the commit lines cannot fit under 200,000 whatever the shared files do; a third part is ruled out by RR-0920 and the Size section. Owed: an
  orchestrator or operator choice, e.g. (a) two parts cut at file boundaries by lens-input (not at the commit lines), or (b) another split the orchestrator names.

## UNVERIFIED (unchanged from stage 2): Step 0 screens (simulator and browser); the Tracked Lots row on the walk machine (migration 335 absent there).
## Protected paths changed by stage 3: none (card file and docs/reports/reviews/task-523/context-r4.md only).

# Stage 4 (2026-12-08) — OUTPUT REVIEW ROUND 1 DONE; GROUNDER OWED

STATUS: RUNNING — grounder owed. No finding fixed or folded (RR-0359). No database, push, close, fold or board merge.

## Done
- Card note through the backlog CLI: deviation 16 (the cut), lane copy note-s4.txt. context-r5.md made by backlog-brief.mjs (it carries the note).
- Review diff re-made after the note: unchanged, 251,596 characters, 57 files (review-s4.diff, byte-equal to review-s3.diff; again equal after the records commit).
- lens-input on the whole review diff, no --list, lens-code-review.md, context-r5, --max 180000: exactly two chunks (in-out-code-review-p1.txt 127,137;
  p2 128,228 characters). Measured in scratch: 180000 is the lowest round thousand that gives two chunks (176000-179000 give three); 200000 also gives two.
  So the bound was raised only as far as needed: --max-chars 180000 --ruling RR-0920 (authority RR-0710, ceiling 200,000 RR-0716); the tool printed
  "Size bound: 180000 (RR-0920)" in each output. No third part was run.
- Part 1: one call. Part 2: the first call returned no answer (all 65,536 output tokens spent on reasoning, no finding line and no VERDICT; lane copy
  out-code-review-p2.attempt1-empty.txt); it was run once more with the same input and arguments, and that output is the one kept. For the grounder to rule
  (deviation 17).
- FINDINGS.md by rule-lists.mjs findings: 12 findings (p1: MED 1, LOW 3, NIT 3; p2: LOW 3, NIT 2), both verdicts PASS; 3 REJECT lines by the lens itself.
- 840f623f1 records-only commit (892942eae form; Operator-Ruling RR-0920, Task task-523, McFrontend-Task MF-128): card, context-r5, FINDINGS.md, TASK,
  the two inputs and two outputs. Real hooks, GATE OK (commit-s4.out).
- Current-checks on 840f623f1: all four pass (current-checks-840f623f1.txt).

## Records (docs/reports/lanes/2026-12-08/mcphone523/, sha256)
- out-code-review-p1.txt ed6e366c4e40ff297821aceb1e33bf02e2c4df718927771b32a6acddf72cc1d8 (findings 7)
- out-code-review-p2.txt 9e872ca8d5e7e2e45c2493148e79782b1302cd2f4548746fa6ed0ecb7877a996 (findings 5)
- in-out-code-review-p1.txt 07e4738d6d428bb11230e0addc720e753b7f1d9c2b546cd44edaefe89431cdca
- in-out-code-review-p2.txt 4fdf81578853373d4b1a164f600ec813f3aafca31e87e7bb575cc45059087632
- FINDINGS.md 6a10d65ee198d9a7f022c795825110ce017e678d838a03e09b6c4600a6b1d514
- TASK 7ce0ff7dd7199236618968116b5c348a50c29f1f38e758528bc61cd7fcc43d81

## Deviations for the output grounder (17; 1-15 are the card's master list in the stage 3 note, note-s3b/note-s3.txt)
(1) pill class plus border; (2) three missed pins re-pinned with dated comments; (3) Step 0 not done, every screen UNVERIFIED; (4) partial phone golden
is a past_due plan_only; (5) Tracked Lots value a direct contract ref; (6) link rows min-h-[44px] py-[14px] (correcting the Account commit note's 52);
(7) -mb-2 on the Account error notice; (8) AccountSituation email, trackedCount, pastDue optional; (9) countTrackedLots in every web state reaching the
plan read; (10) field named appearance, not look (FE-61); (11) Files line gained the two commit 0 paths and three generated paths; (12) accountProblems
accepts derived email, plan-only no-notice allows only past_due; (13) terms box by hand, tick text-report-card, layout title test reads the source;
(14) no new red case for the unticked-submit refusal; (15) walk database lacks migration 335.
Stage 4: (16) the cut: two lens-input chunks at file boundaries in diff order, not commit lines (RR-0920 (a); ruled ALLOWED AS ROUTED by the read-only
rules grounder, grounder-cut.txt.last); bound raised to 180000 only. (17) part 2 run twice: the first call returned no answer (reasoning used all
65,536 output tokens); the second output is the one kept; first kept outside the repo as out-code-review-p2.attempt1-empty.txt.

## Protected paths changed across all stages (frontend surfaces and specs)
scripts/surfaces/_schema/static-page.json, static-page.schema.json, census/contracts.json, census/mobile-product.json, census/web-product.json;
scripts/surfaces/screen-checks.mjs, scripts/surfaces/brand-images.ts; the three descriptors (F01 mobile_parcel_account, F06 web_account, F17
contract_parcels_tracked) and two content files; mobile/src/components/surfaces/{Account,Opening,PageTable,Search}Binding.tsx;
mobile/src/generated/surfaces/mobile_parcel_account.json; mobile/src/constants/{authPage,lotMap,parcelSearch}.ts; mobile/tailwind.config.js;
mobile/assets/splash-lockup.png; src/components/surfaces/web/{Search,Static}Binding.tsx; src/lib/surfaces/maxbld-account.ts; src/lib/parcels/tracked.ts
(SQL read; scripts/steps/_schema/src-sql-ledger.json); src/components/auth/LoginForm.tsx (sign-in path); src/app/(maxbld)/parcel-tool/layout.tsx;
the goldens and fixtures; docs/reports/generated/127-*.md; docs/specs/00-architecture/117_maxbld_brand.md; docs/specs/03-mobile/100_mobile_parcel_cost_tool.md;
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-128-1.json. Stage 4 changed none (records only).

## UNVERIFIED
- Step 0: every screen on the simulator and in a browser (Account at 375 and tablet, billing rows layout, terms box in Safari and Chrome, list markers,
  tab title, splash and Connecting placement).
- The Tracked Lots row on the walk machine (migration 335 absent there).
- The lens's own uncertainty: p2#5 says it cannot see the imports of maxbld-auth.logic.test.ts (the station passed on dc4178e5f, which compiles it).

# Stage 5 (2026-12-08): ROUND 1 FIXES LANDED; OUTPUT REVIEW ROUND 2 DONE; GROUNDER OWED

STATUS: RUNNING. The grounder is owed for round 2. No round-2 finding has been fixed or folded (RR-0359). No database, push, close, fold or board merge.

## Done, in the grounder's order
1. Named check (deviation 13), before any edit: the prior native box (5784c2010 markup) rendered ticked in Chromium 147 (Playwright) with the repo's
   built CSS (globals.css through @tailwindcss/postcss, which emits .accent-report-ink { accent-color: var(--color-report-ink) }): computed accent-color
   rgb(29, 27, 24); the fill is #1d1b18 (374 of 484 px) with a white tick. Evidence: terms-native-ticked-chromium.json and .png and -row.png (lane dir).
   Result: ink with a white tick, so the box is reverted. src/components/auth/LoginForm.tsx is restored byte-for-byte to its 5784c2010 content, so
   it is no longer in the lane diff. The maxbld-auth.logic.test.ts pin is re-pinned by intent with a dated comment. Red: the commit attempt with that test
   staged was refused (red-r1fix.out; web-red.txt section). Safari was not run.
2. p1#1 red first (red-r1fix-phone.out; account-red.txt section), then the px sweep of the Account block in lotMap.ts:
   - column gap-[32px] px-[16px] pt-[24px]; section gap-[12px]; heading 12/16;
   - rows gap-[12px] py-[12px]; label, value, link and button text 16/24. The link row is now truly 14+24+14 = 52.
   - The banner drops the shared mt-3 (it drew 10.5 lower) and keeps -mb-[8px].
   - Named departures (shared keys not changed): the bar px-4 (14, 2 left of the column's 16); the notice text text-sm (12.25/17.5 vs 14/20); the notice radius and padding.
   - Goldens regenerated (account-golden-capture --write, emit-mobile-surfaces --write).
3. Deviation 4: test-only case (plan_only with pastDue false: no Alert, account.plan.managed kept).
4. p1#3: the failed tracked read is logged (Sentry captureException, context 'account tracked count read', no email), with a behaviour case.
5. p1#2 comment (OpeningBinding.tsx); p2#1 the MF-106 comment moved back above FAVOURITE_SQL. 6. p1#4 (unkeyed nodes skipped) and p1#6 (title) test-only.
7. Card notes (CLI): stage 5 note (check result, deviation 14 lock, deviation 17, the px departure) and deviation 18.
8. Commits:
   - 44b952ade, the fix commit. The station FAILED on it: C-2 import boundary, "account.tsx:17: mount file imports @sentry/react-native".
   - cc2ab0d93, the second fix commit (deviation 18): logTrackedReadFailure(error, context) moves into mobile/src/hooks/useTrackedLots.ts. The behaviour
     case keeps the real function via jest.requireActual. The Files line gains that path through the CLI.
   - Station on cc2ab0d93: the first run failed only on a test-worker RPC timeout. Every test file passed and the run took 597 s (kept as
     station-r1fix2.attempt1-rpc-timeout.out). The re-run gave STATION PASS (pass file ~/Buildo-scratch/push-station/pass/cc2ab0d9324950190c4893a858933eb53a896f93.pass).
9. 2f1cd5fe1: the Final Summary round 1 line (own commit, d04026fe5 form): "Review round 1: 6 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder
   <lane>/GROUNDER-r1.md ...; triage <lane>/TRIAGE-r1.md" plus "out-code-review-p1#1 MED fixed 44b952ade". TRIAGE-r1.md (lane dir) holds the
   grounder's outcome lines with the shas: p1#3 at cc2ab0d93, the other fixes at 44b952ade.
10. Round 2:
   - context-r6.md.
   - Review diff 257,372 characters, 57 files (+5,776 on round 1; LoginForm.tsx out, useTrackedLots.ts in).
   - lens-input --max 188000: the lowest round thousand that gives exactly two chunks (185000-187000 give three; measured in scratch).
   - Inputs p1 128,953 and p2 132,189. Dry-run prompt JSON 187,385 and 192,252, both under 200,000.
   - One call per part, --max-chars 188000 --ruling RR-0920. No third part and no empty reply.
   - 8 findings (MED 4, LOW 3, NIT 1), both verdicts PASS.
   - a62fc21a2 records commit. Current-checks on a62fc21a2 all rc=0 (current-checks-a62fc21a2.txt).

## Records (docs/reports/lanes/2026-12-08/mcphone523/, sha256)
- out-code-review-p1.txt 32a420f5360a288b4190574c7b514849b284acf1a9b0b36e7115c7242d1a7f70 (findings 4)
- out-code-review-p2.txt c6d38d87ec18588789868e49188ffde929afa6ba90a74f5adc347905932cfcfb (findings 4)
- in-out-code-review-p1.txt 1ecb10d5172cbd382a6daec3b72ddfd5b0b10d0124343ae69d5f096ec124f264
- in-out-code-review-p2.txt b50d34050dd08595e5a9025be28e2c6828ddb8594cdbc51354a902b67a65ac22
- FINDINGS.md d0313d5779525f1e4a62e66bccf9614b76038ddc93d69bf77a47b72f918f9a09
- TASK 7ce0ff7dd7199236618968116b5c348a50c29f1f38e758528bc61cd7fcc43d81

## New deviations for the round 2 grounder
- (18) The Sentry call is in the hook module, not account.tsx: C-2 forbids the library in a mount file. The Files line is widened with mobile/src/hooks/useTrackedLots.ts.
- (19) The sweep test pins the two remaining rem tokens on the page as named departures of shared keys: px-4 (bar) and text-sm (notice text).
- (20) LoginForm.tsx is fully restored rather than kept with a comment. The record of the check is in the test comment, the card note and web-red.txt.
- (21) The station re-run after a test-worker RPC timeout on the same commit.
- Lens note for the grounder: round-2 p1#3 says the Delete account page shares STYLES (accountColumn and accountNoticeError). The round-1 sweep
  therefore also moved the Delete page's column to px values and dropped its notice's mt-3. That is not fixed here (RR-0359).

## Protected paths changed in stage 5
- mobile/src/constants/lotMap.ts; mobile/app/(app)/parcel-tool/account.tsx; mobile/src/components/surfaces/OpeningBinding.tsx; mobile/src/hooks/useTrackedLots.ts.
- src/lib/parcels/tracked.ts (comment only).
- src/components/auth/LoginForm.tsx (the sign-in path, restored to the pre-lane content; net zero in the lane diff).
- The account goldens (7 phone fixtures plus the mobile copy).

## UNVERIFIED
- Every simulator screen: the Account px values are derived from inlineRem 14, not measured on a device.
- Safari and Chrome walk screens, and the terms box in Safari (Chromium only was run).
- The Tracked Lots row on the walk machine (migration 335 absent).

# Stage 6 (2026-12-08): THE CLOSE — task BUILT, not folded

STATUS: BUILT. No code or test changed in this stage. No database, push, fold or board merge. Lane claim kept for the fold.

## Precedent copied
- The task-518 pair: 05683bda4 (grounder file + TRIAGE.md in one records-only commit) and 694ad3c39 (closing commit, records only, with Operator-Ruling, Spec-diff, Task and McFrontend-Task trailers).
- The task-516 close 4c4e59559 for a later-round card: the earlier rounds' grounder and triage stay outside the lane folder and are named by their Review round lines; the last round's line names the in-folder paths.

## Done
1. GROUNDER-r2.md placed as docs/reports/lanes/2026-12-08/mcphone523/GROUNDER.md by cp; sha256 f035dc861056e02546334e482a579847a4919eb4b8ecaabffaa3d01a41cb6147 (equal to the grounder's figure). Not edited.
2. TRIAGE.md: the heading line and the grounder's five outcome lines (p1#1, p1#2, p1#3 ruling:RR-0385; p1#4 and p2#4 pile). check-lane-close.mjs --outcomes: checked 5 ids, rc 0.
3. b55daa1ee records-only commit of the two files (real hooks, GATE OK).
4. Card (backlog CLI): the stage 6 dated note (round 2 ruled; deviations 18 to 21 accepted; the three MED as ruling RR-0385 with the later fixes; UNVERIFIED; acceptance reasons); the Final Summary rewritten with the round 1 lines kept verbatim and the Review round 2 line plus its three MED lines; references to the repo copies of REPORT.md, GROUNDER.md and TRIAGE.md; acceptance 2, 3, 4, 6, 8, 9, 11, 12, 13 and DoD 1, 2, 3, 4, 5, 7, 9 ticked; status BUILT.
5. The closing commit carries only the card, this REPORT.md copy and nothing else.

## Round 2 outcome (Sonnet-Rule-O523b, ruled at a62fc21a2)
- 5 CONFIRMED: p1#1 MED, p1#2 MED, p1#3 MED (ruling:RR-0385, not fixed); p1#4 LOW, p2#4 NIT (pile). 3 REJECTED: p2#1, p2#2, p2#3.
- Deviations 18 to 21 ACCEPTED; deviation 13 remedy confirmed carried out; deviations 1 to 17 stand.
- Later fixes for the follow-up card the orchestrator opens: p1#1 log the failed tracked read only for plan or plan_only (or skip a 403); p1#2 gate the Email flag on the kind; p1#3 an Account-only column and notice key so the Delete page keeps L.column, or a recorded departure.

## Acceptance
- Ticked: 2, 3, 4, 6, 8, 9, 11, 12, 13.
- Open: 1 (dev-build typing check not run, no simulator); 5 (375 simulator baseline check not run); 7 (round 2 p1#2: PROFILE and Email draw in loading and failed); 10 (Chromium only, Safari not run).
- DoD open: 6 (queue row is the orchestrator's, c16a08746), 8 (Delete page spacing moved beyond the card, p1#3), 10 (close-out reply is the orchestrator's).

## UNVERIFIED (for the operator walk)
- Every simulator screen; every Safari and Chrome screen; the terms box in Safari; the Tracked Lots row on the walk machine (migration 335 absent); the Account px values on a device.
