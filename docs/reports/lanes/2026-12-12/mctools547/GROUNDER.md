Grounder: Sonnet-Reviewer-547-Out
Lane: mctools547
Form: single
Reviewed: deaf39dd61fdfaa77df94d1477086d81c91b5554
Diff-sha256: 1e6f3ef6a659f6ba110a41a6813353efecb07cf2826f55db473a915d282d482b
Findings: 4
Dropped after verifying: 4

## Findings
review#1 CONFIRMED scripts/analysis/rule-lists.json:268 "web_account_delete.content.json" [MEDIUM because light.not guards only web_account_delete among the content files, but mobile_parcel_account.content.json (keys account.delete_page.what, .window, .failed, .keep: the account deletion text) and web_account.content.json (account.delete, account.payment_failed, account.payment_methods) match scripts/surfaces/**/*.content.json on light.allow. wordsOnly refuses a content.json change only for keys matching legal, sponsored, not_evaluated or pending, so an edit of those deletion and payment words passes at launch, commit and close. web_landing.content.json (nav.sign_in, plans.price) is also reachable. Fold: add the two account files, and any sign-in or payment word file, to light.not, or widen the key test; fold needs an operator ruling on where the line sits (pending that item; the default, adding both account files, changes nothing for the other cards).]
review#2 CONFIRMED scripts/analysis/rule-lists.json:268 "src/tests/surfaces/surface-goldens.ts" [MEDIUM because light.allow takes mobile/__tests__/** and light.not names only the *.lint.test.ts and *.coverage.test.ts guards, so mobile/__tests__/signIn.behaviour.test.tsx, signUp.behaviour.test.tsx, authGate.test.ts, useAuth.test.ts, appleAuth.test.ts, paywallStore.test.ts, accountPage.behaviour.test.tsx and the account goldens are editable on a light card (sign-in, payments, account deletion tests); the same holds for AccountBinding.tsx, which holds DELETE_ACCOUNT_ROUTE and the delete flag wiring, under mobile/src/components/surfaces/**. AC#1 names those areas as ones a light card must not change. Fold: add those test and binding paths to light.not, or narrow the allow glob; the reviewer prompt names a weakened test but nothing machine-checked stops it.]
review#3 CONFIRMED scripts/hooks/check-task-files.mjs:57 "if (taskFiles.length === 0) return 0;" [LOW because the commit check of a marked card runs only when the commit message has a Task: trailer and the commit stages that card file. A code commit that stages src, scripts or mobile paths without the card file, or with no trailer, returns 0 before the light block at line 63, so AC#2 (refused at each commit that stages a path under src, scripts, mobile or migrations) holds only for commits that carry the card. The same early return gates the existing Files check, so this is today's reach, and the close judges the whole range, so nothing lands unjudged; the gap is the missing earlier refusal.]
review#4 CONFIRMED src/tests/backlog/check-lane-close.logic.test.ts:2676 "light path: no STATION" [LOW because no close test removes the Path: light line from the lane's closing copy of the card. Every L2 case writes the marker to both copies (light: o.light in taskText for before and after), so the code that reads the marker at the launch commit (lightAtL, check-lane-close.mjs:1380) is not exercised against a lane that deletes its own marker; AC#2 names that case. The code reads baseTask, so I found no bug; the test is missing.]

## Dropped
scripts/hooks/check-task-files.mjs:67 readTable() reads the lane's working copy of the table at commit, so a lane could widen its list there; dropped because the close judges against the board's light key (the pin at check-lane-close.mjs:1427) and AC#2 says so.
scripts/analysis/rule-lists.mjs:436 WORDS_KEY is lowercase and tested on top-level keys only; dropped because the real content.json and page-text.json keys are flat dotted lowercase (footer.legal, legal.line) and the planted cases refuse them.
scripts/analysis/rule-lists.mjs:417 isLight could be set by a stray Path: light line; dropped because it reads only the Description block, only a whole line, and the close reads the card at the launch commit; the tests cover the Plan and Notes cases.
scripts/hooks/check-lane-close.mjs:1028 the early return in planGateInner skips plan evidence checks; dropped because it comes after the build or fix type test and after resolveTask, and it keeps the ids errors computed earlier (stricter, not looser).

## Validation
- plan: none (light card, no plan stage; acceptance read from REVIEWER-PROMPT.md)
- findings: scripts/analysis/rule-lists.json:266-269, scripts/hooks/check-task-files.mjs:57-76, src/tests/backlog/check-lane-close.logic.test.ts:2650-2690
- descriptors: scripts/analysis/rule-lists.mjs:417-520 (isLight, filesChanges, lightErrors, wordsOnly), scripts/hooks/check-lane-close.mjs:668-680, 1010-1030, 1380, 1427, 1436-1443
- milestone: none
- exploit: lightErrors fail-closed on missing keys (rule-lists.mjs), stationProblem (check-lane-close.mjs:657-666), pin at check-lane-close.mjs:1427, light.allow and light.not against real file lists (git ls-files)
- red-green: not run; read the test diffs only (rule-lists.logic.test.ts, check-task-files.logic.test.ts, check-lane-close.logic.test.ts); lane red-n.out files not read (none present in the lane folder)
