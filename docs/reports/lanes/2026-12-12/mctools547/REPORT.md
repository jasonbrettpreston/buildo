# REPORT: lane mctools547, task-547 (TOOLS.LIGHT, the one light path)
Status (Spec 137 rule 3): task-547 BUILT, lane mctools547: five work commits, two round-1 fix commits and one round-1 test commit landed through the real hooks; output review round 1 in the single form ruled and closed

## Work commits (branch wf2/mctools547, launch base 7acb88e33)
- 076749c7b the light key of rule-lists.json (allow, not, records) and isLight, parseNameStatus, filesChanges, lightErrors, wordsOnly and the validateTable line in rule-lists.mjs; tests A1-A4, T1. Red 5; hook 3 min 1 s, 514 + 13 passed.
- bea70e4cc check-task-files.mjs judges a marked card's staged name-status with the words guard, before the Files check; test C1. Red 1; hook 39 s, 20 passed.
- 8fd95e966 check-lane-close.mjs: the launch gate returns early for a marked card, listed in planGateAt, light read from the board pin, the no-plan-output waiver for a card marked at launch, lightCloseErrors (the light check and STATION.pass by stationProblem); tests L1, L2. Red 3; hook 3 min 8 s, 518 + 13 passed.
- 0ee72ed32 backlog-brief.mjs: the reviewer's Files line and light paragraph with the ten acceptance #5 risks; the one Path: light take-order line; tests B1, D1. Red 2; hook 2 min 20 s, 211 + 13 passed.
- 97001972b the Spec 137 7.1 dated note; test S1. Red 1; hook 43 s, 34 + 13 passed.

## Output review round 1 (single form)
- Inputs deaf39dd6: in-out-single.txt (89,263 characters) and TASK, after STATION PASS on 29c845929.
- GROUNDER.md (Sonnet-Reviewer-547-Out), saved unedited after the reviewer re-issued its first file (the save refused it on form): review#1 MEDIUM, review#2 MEDIUM, review#3 LOW, review#4 LOW confirmed; 4 dropped after verifying.
- review#1 and review#2: account, sign-in, auth, paywall and landing paths reachable through light.allow. Fixed by the reviewer's default fold in a5fc04714 (13 light.not entries) and, by the reviewer's ruling on it, completed in d04f6a362 (18 more entries, web_landing.content.json among them pending the operator); test T1b red first both times; FIX-CHECK.md signed by the reviewer. The reviewer ruled no on the leftover name-scan groups (admin media delete files, unauthorized-state goldens).
- review#4: the missing test of a closing copy without the marker, added in 7dc23bca3 (test only; the code holds).
- review#3 piled (the commit check reaches only commits that carry the card, as the Files check does; the close judges the whole range).
- STATION PASS on 7dc23bca3 (run 2; run 1 failed with every test passed on two test-runner worker RPC timeouts under a high host load): STATION.pass in this folder.

## Deviations
- The planted dropped-token case uses nbr.since (page-text.json at 879ad714b has no gal.slide).
- wordsOnly takes the changed paths as a second argument.
- The launch gate's early return keeps the ids lines computed before it.
- backlog-lane.mjs unchanged (plan section F).
- LIGHT-TIMES.txt is written by the orchestrator after the first three light folds (AC8), not at this close.

STATUS: ready
