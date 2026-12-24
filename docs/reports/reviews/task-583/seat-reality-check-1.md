SEAT FILE: Seat-Reality-T2, reality check of the plan for card task-583. Method: git read-only (cat-file, log, show, merge-base), the cards' front matter, the job logs under ~/Buildo-scratch, the rulings file read by RR id. Nothing run, written or checked out. I did NOT run the close check (barred), so the real refusal text of each card is UNVERIFIED unless it is read from the script.

Headline counts. 54 distinct shas from the McFrontend and McBylaws tables: 54 exist, 54 are ancestors of the board head and of origin/wf1/mb-rulings (tip 53cee2dbf), each subject names the card the table says. The four DONE stamps (af9924543, a99a48fa6, 3fbe55f59, fdb6cd266) are first-parent and on origin. All "Reads now" columns match the card front matter and the queue status lines (all checked except the AV3 rows beyond RUNNER-T4). The mismatches are elsewhere, below. Board head is now 3826e1dfb (plan: 9a0366fe1); the two later commits touch only task-575 and task-583, so the queue files and the 29 cards are unchanged.

### reality-check#1 HIGH: task-307 and task-308 cannot be edited through the card tool, so C2 as written fails for two of the 29 cards.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:91 "A card carries it as the first line of the card file."
Both files carry the front matter keys twice (status RUNNING, then status BUILT, with a second assignee, created_date, updated_date and labels block). The read-only command `backlog task view task-307 --plain` and the same for task-308 return "Task task-307 not found" (the other 27 cards read fine). A scan of all card files finds duplicate status keys only in these two. RR-0852 (rulings file) records the same: the CLI cannot read 307 and 308 and "a hand repair ... was refused by the permission check". The plan says all 29 cards are edited through the card tool (P:23, P:101).
Mismatch table: task-307 reads RUNNING (first copy), BUILT (second copy); task-308 the same. Neither is in the CLI.
Change the plan to: move task-307 and task-308 out of C2 into an operator point (a hand repair of the duplicated header, then the WAITS edit), or drop them from the Files line and the 29 count (29 becomes 27 and "Eight Task trailers" in C2 becomes six); their status words in the Verify-first table become "UNREADABLE by the card tool, listed for the operator".

### reality-check#2 HIGH: the mandatory note says "The true status is BUILT" for task-375, but D10b (the timeout variable read) and acceptance A8 are open by the card's own words.
Evidence:
scripts/hooks/check-lane-close.mjs:808 "task closes only with an @lane-<name> assignee"
docs/specs/00-architecture/137_mcqueue.md:78 "Built and committed locally; not yet pushed or not yet landed."
The task-375 card says: "D10b's DB read and acceptance A8 are OPEN pending the operator's DB GO, so this task is NOT complete and stays RUNNING." Its folds d9f2143a7 and 01c707bca landed parts A, B, D and D11b only. AC open 14 of 14. The plan's refused-card note (P:242) states the work "landed" and the true status "is BUILT" for every one of the 24 cards. For task-375 that is false.
Change the plan to: task-375 gets a different note text: parts A, B, D, D11b landed (folds d9f2143a7, 01c707bca, on origin); D10b and A8 open on the operator's database GO; status WAITS on that GO; it is not in the "close route" P1 list as a BUILT card.

### reality-check#3 MED: eight more WAITS cards are only partly landed, so the same "true status is BUILT" note is wrong or at least unproven for them.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:77 "The work landed and the evidence exists"
Findings from the card notes (each checked against `git log -F --grep "Task: task-N"` and the lane folders):
| Card | What landed | What is missing or open |
| --- | --- | --- |
| task-90 | b44c739d7, d5b7ca8f4, bc48872bf, aa8b5a7b0, e397aae12 (policy landing) | AC 2, 4 (partial), 5 (grounder), 6, 7, 8 open; note says "AC5 owed ... Task stays RUNNING" |
| task-373 | 87f5889fd, f57c0ad52, 54f7d8a16 | the mount-gated storeLookup in semi-question.tsx stays "as a residual for the operator to accept"; no acceptance recorded |
| task-378 | d5f239cec, 25bc874c7, ef93041bf | retro defect (2): a slice value UNRESEARCHED crashes bundle load; "NOT closed" (task-395 does not close it); the lens set owed again |
| task-395 | 4ad8c840e, 29912ef52, fold 0b7d64336 | same UNRESEARCHED gap: "one defect is NOT closed by this task as built" |
| task-387 | 3a78798da, 7f9b941ae, e2b2523e3 | step 4 audit: 32 findings "not fixed with a written reason"; retire list and C1 to C5 depend on the operator |
| task-377 | 9dc3f9ee9 (evidence only) | AC3 (a separate grounder verdict per recommendation) is "not met by this lane"; AC 1 to 4 all unticked |
| task-368 | 65b1d6dce, bdcca8e74 (verdicts) | AC2 (every CONFIRMED finding has a fix task or an OPERATOR draft) is not recorded on the card; AC 1 and 2 unticked |
| task-372 | ba0892689, 2744b12df, 83f7dc9e3 | its own D1 (freshness compare) is NOT fixed on this card; done by task-265 and other defects by task-454 (the card says so) |
| task-407 | f0c3ad833, 29e8e537b, bbb0b31f2, e8dbffb0f, 7148c8c8c | step 4 audit: 6 findings UNADDRESSED |
Whole scope landed (my reading of scope against the commits' `--stat`): task-307 (9ce1f3b8e, 2 of 2 AC ticked), task-308 (1c47f4c79, 3 of 3), task-354 (247026905, 9ec753794, c35105324; both AC ticked, CI run recorded), task-374 (b01c90e60, 49fb1bd92), task-381 (5d812e3f7, fold cfc001d3e), task-383 (3ef8a95ac, 26a4a928c, fold 572ebe54a), task-389 (c32217704, cd3ba3a50), task-396 (1a0fcfa96, 49ed6b7bb), task-406 (rounds 1 to 6, GROUNDER.md present), task-411 (6bf322314, fold da49bc702), task-366 (cb026342c to 8c8e5fe99; only the grounder file missing, per the card), task-376 (35574d8c7, 70d85f509, with one retro defect on Spec 100:127), task-384 (ec063fd58, 0913e3f21; "not done" items are named out of scope), task-99 (ccc6d122d). Not found: nothing; every named commit is on origin.
Change the plan to: split the refused-card note in two forms. Form A (whole landed): the text at P:242. Form B (part landed): "the landed part is <shas>; open: <named>" with the card's status WAITS on that open item, never the words "true status is BUILT". Put task-90, 373, 375, 377, 378, 368, 372, 387, 395, 407 in form B (or move them to the operator list as "part landed"). The count "24 cards whose work landed" (P:255) becomes 14 whole plus the partials listed.

### reality-check#4 HIGH: the note's stated reason is false for 14 of the 24 cards, because a lane report folder with a TASK file naming the card exists for each.
Evidence:
scripts/hooks/check-lane-close.mjs:841 "no ${dirNote} holds a TASK file naming exactly"
The plan's exact note names "(check-lane-close.mjs:<808 or 841>: <no lane assignee | its lane left no report naming it>)". A scan of docs/reports/lanes/*/*/TASK finds a TASK file naming: task-366 (BL-COMPLY2), 375 (BL-FIXTOOLS, BL-GATE375), 376 (BL-FIXSPECS), 378 (BL-FIXTUNE), 381 (BL-HOOKS3), 383 (BL-THINROUTE), 384 (BL-REPORTOWN, BL-REPORTOWN2), 387 (BL-RULESACC), 389 (BL-LEGAL), 395 (BL-CFGBOUNDS), 396 (BL-MASSING), 406 (BL-V2LIST), 407 (BL-V2LAYOUT), 411 (BL-AREAFACTOR). For these the :841 branch does not fire; any refusal comes later in closeErrors (missing GROUNDER.md: 366, 376, 378, 381, 383, 384, 389, 395, 411 have none; missing references, lens outputs). Only task-307, 308, 354, 372, 374, 90, 368, 373, 377 have no TASK file (:841 true), and task-99 is the :808 case (bare @lane). The 14 cards may also be refused by the TASK-file lookup elsewhere; I did not run the check.
Table (reason that is true today, read from the lane folders): :808 = task-99; :841 = 307, 308, 354, 372, 374, 90, 368, 373, 377; other reason (no GROUNDER.md, others) = 366, 376, 378, 381, 383, 384, 389, 395, 411; has GROUNDER.md, other reason unknown = 375, 387, 396, 406, 407.
Change the plan to: the lane writes into each card note the refusal line the check actually printed (the lane runs the check in its worktree before the note), not a fixed template; the template's alternative list gets a third entry "<the check's own first refusal line>".

### reality-check#5 MED: task-372, task-374 and task-384 already carry the operator-ruled "BUILT, closing note" and a correction note; the plan adds a second note and flips them to WAITS against RR-1270 item 2.
Evidence:
scripts/hooks/check-lane-close.mjs:808 "the assignee @lane-${dropped} was dropped in the closing commit"
Commit bddcb8257 (2026-12-22, on origin) message: "task-372, task-374 and task-384 stay RUNNING: the close check refused BUILT without lane close evidence, so each carries its note and a correction note, and the status correction (RR-1270 item 2) is owed". RR-1270 item 2 (operator, "1-4 yes") reads "task-372, 374 and 384 marked built rather than dropped". Each card's last two notes say so and that "its route is to be ruled by a grounder". The same commit moved the owed line from task-384 to task-285, not task-584. The plan's table (P:219, 220, 221) and Open choice 4 do not mention these notes.
Change the plan to: for 372, 374, 384 add no new dated note and do not change the status; list them in P1 with the pointer to the existing notes; the P1 recommendation (an owed line on task-584) is replaced by: "route ruled by a grounder, as the notes on the cards already say", because task-584 (TOOLS.STATION, a tool-only station-pass change, RR-1378) does not hold a one-time listed close and its own text says the close code is a protected path.

### reality-check#6 MED: task-236 is labelled dead by the operator (RR-0852); the plan sets it WAITS, and the plan cites RR-0852 for a drop it does not make.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:69 "A WAITS row names what it waits on inside"
task-236 carries label dead and its note "2026-12-06 RR-0852 ... Labelled dead; no lane holds this card". RR-0852 (operator "just label then as dead") only labels cards 307, 308, 179, 187, 215, 217, 236; it says "The queue rows MB-18, MB-31, MB-86, MB-94 and MB-27 are not changed by this ruling." task-217 is DROPPED, but by RR-1019 on 2026-12-09 ("yes drop the dead engine cards - if they are dead"), not by RR-0852. The plan's AC5 says MF-73 "waits on the dropped task-217"; MF-73's own row waits on "MB-94 c, then E-COST MB-86 lines", and task-217 is the MB-94 card. task-236's dependencies (TASK-235, TASK-187) are dead cards too. The plan sets task-236 WAITS on MB-27 (RR-1377), and MB-27 itself becomes WAITS. RR-1377 says nothing on task-236.
Change the plan to: task-236 is not moved to WAITS by this card; list it for the operator as "dead per RR-0852, no drop ruling (RR-1019 covered the engine cards of 2026-12-09)"; state RR-0852 as "labelled dead" and RR-1019 as the drop wherever the plan names task-217.

### reality-check#7 MED: the plan sets MF-52 and MF-86 DONE although the rows' own status lines name operator steps, while MF-101 and MF-105 with the same kind of step are held BUILT.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:77 "The work landed and the evidence exists"
MF-52 status line: "the owner y at the push (host-policy.ts); the operator reads the new sentences, turns on the portal's payment-method update and walks the page". MF-86: "the operator saves the amounts in admin and walks the pages". MF-49 done-condition (row text): "before any store submission, confirm in App Store Connect and Play Console that ca.maxbld.app has no public release". The MF-86 migration 336 dev job did close (MF86-336 dev/job.log, 2026-11-28 09:47:45, c3 PASS, c4 closed). MF-52 also lists notification settings (moved to MF-59 by its own 2026-11-11 note) and web delete account (task-474 BUILT, MF-100, not DONE). The plan keeps MF-105 "held for the operator's walk before DONE" and MF-101 for the same reason (P:157, 158).
Mismatch table: MF-49 DONE (task-313 DONE; store-console check not evidenced), MF-52 DONE (tasks 271 and 468 DONE; operator walk and portal setting not evidenced), MF-86 DONE (task-466 DONE; amounts save and walk not evidenced), MF-92 DONE (task-322 DONE; done-condition met by 246ceb424).
Change the plan to: MF-52 and MF-86 read BUILT with next naming the operator step (the MF-105 form); MF-49 and MF-92 may stay DONE if the lane quotes the done-condition and states the store-console step is "before any store submission" (not a gate for DONE), or also BUILT. The "DONE" count (P:172 to P:220) falls from 4 to 2 or 1.

### reality-check#8 MED: BUILT is defined as "not yet pushed", but the plan sets 25 pushed rows BUILT with an expiry, and MB-96 BUILT against task-99 WAITS is a DRIFT under the weekly check.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:78 "Built and committed locally; not yet pushed or not yet landed."
docs/specs/00-architecture/137_mcqueue.md:25 "compare its Backlog status with the queue row's word"
Every BUILT proof sha in the tables is on origin (checked, all yes). Open choice 3 (P:344) chooses "a row's word mirrors its card's word" to avoid DRIFT. That rule fails for MB-96: task-99 carries the queue-row label, will read WAITS (:808), and the row reads BUILT. The row text also gets "expires D+7" (P:128), which resurfaces every BUILT row a week later though the work is pushed. For the rows whose card is BUILT, DONE needs the stamp; the plan's choice not to write DONE is deliberate and recorded, but not reconciled with the word list.
Change the plan to: add one sentence to Open choice 3 naming the departure from the BUILT meaning (pushed work reads BUILT because the cards read BUILT) and the DRIFT for MB-96 and task-99; either set MB-96 to WAITS with the commit ccc6d122d in the note, or leave a stated exception. State the expiry rule for BUILT rows that are pushed (D+7 resurfaces them).

### reality-check#9 MED: results of the TO VERIFY rows I could settle; two contradict the plan's own AC5.
Evidence:
src/app/admin/report-preview/page.tsx:5 "No state, no client bundle. Not stored lot data."
docs/specs/00-architecture/08_agents.md:369 "until it ships, execution is Claude."
Results:
| Row or card | Result |
| --- | --- |
| MF-73 | part landed: the producer and switch exist (src/lib/admin/report-preview-live/stored-page.ts holds maxbld_internal_preview_enabled; page.tsx has no switch, no lot search, no candidates list, no Preview banner or stored-field table). Admin page wiring not found. Plan "no proof, operator list" is right; AC5 (closed with ruling) is wrong. |
| AV3-F-SPEC08-28 | likely landed: Spec 08 line 28 and rule 9 now say PLANNED not built (commit 3b9df6527, 2026-09-22, on origin), before the row's own date 2026-10-27. Whether that is the card's correction is for the lane to confirm. AC5 says closed; the table says "no proof": contradictory. |
| INC6-MIG330 | whole: c1 to c4 PASS, job INC6-MIG330-dev closed 2026-11-17 13:55:08, keys_present 3, seedcheck 3/3; migration 330 in 517df6c22. DONE fits. |
| INC6-RECAP | whole: job INC6RECAP-teststack c3 PASS 2026-11-18 07:53:27, closed 07:53:28 (624,325 rows, rerun 1921, 0, 0, golden 150/150). a8ce7ad79 on origin. DONE fits. |
| task-533 | whole: PASS 2026-12-09 09:57:34, undo PASS 2026-12-09 11:16:43; the capture files entered task-97 in commit 0397d6e7b (folded by c1a279537). Caveat: its notes of 2026-12-10 and 11 use the card to deliver a job form for the next database job; DONE may be early. |
| task-517 | whole: PASS 2026-12-06 23:34:56, undo PASS 2026-12-07 00:02:26; b10aeffc1 (task-507) on origin. DONE fits. |
| MB-120, MB-121 | each queue file holds the commit once (be89b3751, d95d21e46) in the row's fold note; no note is owed. |
| MB-95 | Q-H2 a (decision-70) drops the J5 storeys backfill chain 7.7 to 7.9 and 7.23; the row's other three checks are untouched; keep LATER, do not DROP; the mapping of "loader fix and data job" to J5 is the lane's reading, not the ruling's words. |
| MB-96 | whole: catalogue.js:269 stateViolations and :272 reject a state not on or off, test switch-state-closed.logic.test.ts present, ccc6d122d (2026-11-09) on origin. |
| INC8-RECAP | evidence true: MB119-GO2 dev PASS 2026-12-07 12:31:54, 804,899 rows, 1,921 lots; the row's wait on INC6-MIG330 is met. |
Change the plan to: AC5 loses MF-73 and AV3-F-SPEC08-28; the tables record the results above; AV3-F-SPEC08-28 reads "likely landed in 3b9df6527, lane to confirm".

### reality-check#10 LOW: rulings quoted. Most match; two readings need tightening.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:83 "Held by an operator ruling. The ruling is quoted."
RR-1377: verbatim "1 yes 2 yes 3 after. we should sort these by McAdoption ..."; asked: 1 drop MB-54, 55, 56; 2 one records card; 3 increments 7 and 8 alongside or after. The plan's use for MB-54, 55, 56 DROPPED and for increments 7 and 8 "after" matches. The same quote is placed on 24 card notes and on every MF row note: it authorises the card, not each status; acceptable but the notes should say "authorising this card". RR-1376: decisions 1 to 6 are the orchestrator's (the plan says so, P:80); MB-88 LATER with event expiry and MB-53 parked match decisions 3 and 4; AV3-RUNNER-T4 FROZEN with the saved copy rfx4.tracked.patch matches decision 5. RR-1383 MB-96 and task-99 BUILT matches; RR-1384 item 1 matches MB-90 WAITS. RR-0943: the operator ruled the stored cost capture and the sameness check "not needed now"; MB-86's row is that capture (next: "Rehearse and run cost capture job"), so FROZEN is defensible, but AC5 ("closed with that ruling quoted") conflicts with FROZEN, and RR-0943's own reading says the capture cards "wait and gate nothing" (a wait, not a freeze). MB-88 and MB-90 changes rest on orchestrator decisions, so the event expiries are the orchestrator's, not an operator-set exception.
Change the plan to: AC5 drops MB-86 from "closed"; the MB-86 FROZEN note says "the cost capture job and the sameness check" and quotes RR-0943 in full; add "(authorising this card)" to the shared quote.

### reality-check#11 LOW: row sets that are inconsistent with the plan's own changes, and omitted expired rows.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:117 "DONE, FROZEN and DROPPED rows have no expiry."
(a) The INC-6c row's next list names 19 open m-8 cards including task-91 (set DONE) and task-99 (set BUILT in effect). (b) MF-113 is set BUILT now (status line still names task-496's dev re-run), while MB-113, MB-115, MB-116, MB-119 are held for the same job (MB119-GO2 PASS) and task-496 is still RUNNING (live worktree Buildo-wt-mcdb496). (c) The operator list (P:250 to P:258) omits expired open rows: MF-85 (RUNNING, expired 2026-11-22), MF-47 (WAITS, its own text says landed, 45b29ef42 on origin), MF-12, MF-19, MF-36, MF-60 to MF-64, MF-67, MF-68, MF-71, MF-79, MF-80, MF-82, MF-84, MF-88 to MF-90. AC6 says "including", but its stated aim is every open row past expiry. (d) The plan names task-571 as "the live successor"; task-571 reads BUILT, with no worktree in git worktree list.
Change the plan to: INC-6c next lists 17; MF-113 held with the MB rows or its next text cleaned; the operator list adds the omitted expired rows (or AC6 says "the 21 named, others in the weekly check"); "live successor" becomes "task-571, BUILT".

### reality-check#12 LOW: size claim is about 20 percent low; still far under the stop.
Evidence:
scripts/hooks/check-lane-close.mjs:46 "prints the review diff the lane brief gives"
Precedent 3facda6eb: `git show --format=` is 31,360 bytes for 20 files (1,568 a card; 20 files, 160 insertions, 20 deletions), against the plan's "33,326 bytes, about 1,670". The plan's note (about 660 characters plus shas) is longer than the precedent's note (about 440). Each card diff also carries three context lines before the new note: for task-411 2,791 bytes, task-373 1,315, task-376 1,561, task-389 1,741. My estimate (4 times the file name length, 900 for note and status and date hunks, plus context) is 67,800 for the 29 cards, about 2,340 a card, against the plan's 55,000 at 1,900. Still below 110,000 and 150,000.
Change the plan to: expected about 68,000 and high about 85,000; per card about 2,300; keep the 110,000 stop-and-ask.

### reality-check#13 NIT: smaller facts to correct.
Evidence:
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:132 "merge-base', '--is-ancestor', sha, tipSha"
Two proof shas the table calls "fold" are not first-parent merges: 997915538 (task-467) and 4e697904e (task-479) are lane commits inside a later merge; both are on origin, no DONE stamp rests on them. Other non-first-parent shas (dc21bb069, 92f89d5da, b10aeffc1) are labelled "build", which is right. No task-467 or task-479 first-parent "fold task-N" merge exists. The plan header "Head 9a0366fe1" is now 3826e1dfb. Q3 (mcbylaws-queue-check.mjs:91) treats every list line starting "- MB-nn" as needing MB-nn@sha: the patch's new subsection "MB-26 held sub-items" must not start a line with "- MB-26a"; the plan's form "- Row MB-26a" avoids it, keep that.
Change the plan to: say "lane commit" for 997915538 and 4e697904e; re-print the head at launch; add the line-start rule for the new subsection.

reality-check: 13 findings

UNVERIFIED (could not be settled without running the close check or reading barred paths):
- The actual first refusal text of the close check for each of the 14 cards in finding 4 (not run).
- Whether the MF-49 store-console step and the MF-52 portal setting were done (no evidence path; operator steps).
- The weekly DRIFT result for the MB-96 and task-99 pair (reasoned from the spec, not run).
- Whether AV3-F-SPEC08-28's card is what 3b9df6527 changed (commit predates the row).
- The first-parent fold of task-467 and task-479 (not found; folds may be in a differently worded merge).
- The size figure is an estimate from file name lengths and note lengths; `--review-diff` was not run.
- MB-114, MB-117, MB-118 and MB-119 "done-condition" met in full: I checked the commits and dev job logs (MB118-339 dev closed 2026-12-05, MB119-GO2 dev PASS 2026-12-07), not each acceptance line.
- AV3 rows other than AV3-RUNNER-T4 (FROZEN, matches) and AV3-F-SPEC08-28 (LATER, matches).