Seat-Regression-T3, plan review of task-583 (QUEUE.TRUEUP). Read-only. I ran no test, no database, no Python. I did not enter the mcdb496 worktree: only `git worktree list` and `git log` of its branch. Plan lines are cited in prose as P:<line> from the `backlog task view task-583 --plain` output. The board head is now 3826e1dfb. The plan was written at 9a0366fe1, and only card-file board edits came between them.

### regression#1 HIGH: Setting the 23 old lane cards (and task-99) to WAITS turns finished cards into launchable ones, and WAITS is the wrong word for what they are.
Evidence:
scripts/analysis/backlog-lane.mjs:69 "if (status !== 'LATER' && status !== 'WAITS') refuse("
scripts/analysis/backlog-next.mjs:39 "const ready = (t) => !t.draft && ['LATER', 'WAITS'].includes(status(t))"
scripts/analysis/backlog-next.mjs:10 "next card of the label (its LATER or WAITS card with the lowest ordinal)"
scripts/hooks/check-lane-close.mjs:1013 "if (type !== 'build' && type !== 'fix') return { errors: [], lists: 0"
docs/specs/00-architecture/137_mcqueue.md:80 "| WAITS | Waiting on a named task, lane or event. |"
docs/specs/00-architecture/137_mcqueue.md:81 "| OPERATOR | Waiting on an operator answer or action. |"

What RUNNING protects. The launch tool takes only LATER or WAITS cards. A RUNNING card cannot be launched twice.
- backlog-next lists LATER and WAITS cards as ready. With `--lanes` it names the LATER or WAITS card with the lowest ordinal as "next" for each lane label.
- The plan gate at check-lane-close.mjs:1013 returns no errors for any card that is not type build or fix. So record cards need no reviewed plan.
- That makes task-307, 308 and 236 (all type record) launchable straight from WAITS. For task-236, P:213 says WAITS.
- The build and fix cards among the 24 would be stopped only by the missing plan evidence. The lane brief and the launch gate's wording do not stop a person who adds that evidence.

Why WAITS is not faithful.
- The plan's own card note says "the true status is BUILT" (P:242). The status word says something else.
- WAITS means waiting on a named task, lane or event. Nothing here waits on that. The cards wait on an operator route (P1).
- The spec word for that is OPERATOR. It is not launchable and not "ready" in backlog-next, and backlog-next prints a separate advisory OPERATOR section. A card in that section needs the two lines Grounded: and Recommendation: at the start of a description line (Spec 137 rule 13 dated note 2026-11-19, RR-0232, RR-0233, read in backlog-next.mjs:6-7).
- WAITS also lowers the visibility of the orphan-RUNNING list that backlog-next --lanes prints. That list is the only thing that shows these cards as unfinished.

Change the plan to: In the plan, use OPERATOR instead of WAITS for the P1 cards (task-307, 308, 354, 372, 374, 384, 90, the 16 of 2026-11-24, task-99). If OPERATOR is rejected, leave them RUNNING with the dated note, which is the plan's own undo (open choice 4). Add to each card the two lines Grounded: and Recommendation: that backlog-next checks. Edit task-583 open choice 4 and card plan commits C2 and C3 to say OPERATOR. Drop the P:213 task-236 WAITS or change it to OPERATOR for the same reason. Do not use WAITS on any card that has no named waiting event.

### regression#2 HIGH: The WAITS route contradicts three earlier decisions the plan never cites: RR-1270 item 2, the 2026-12-22 retire commit bddcb8257, and the `dead` label rulings.
Evidence:
scripts/hooks/check-lane-close.mjs:808 "task closes only with an @lane-<name> assignee"
scripts/hooks/check-lane-close.mjs:841 "holds a TASK file naming exactly"
docs/specs/00-architecture/137_mcqueue.md:209 "Before any write it refuses a task not LATER or WAITS"

Why the cards were left RUNNING.
- The close check was added by task-366 COMPLY.2, in commit 5f18d8115 (2026-11-20). Its title says the close check "cannot be tricked by status, trailer, name, quote, header, task scope, diff or assignee attacks". Lines 808 and 841 are the assignee and TASK-file legs of that rule.
- RR-1270 item 2 (operator "1-4 yes"): "task-372, 374, 384 marked built rather than dropped". The operator ruled BUILT, not WAITS.
- Commit bddcb8257 (2026-12-22, Operator-Ruling RR-1270 and others) wrote on those three cards a BUILT closing note and then a "Correction 2026-12-22". It said the status was not changed because the close check refused BUILT, "the status correction is owed and its route is to be ruled by a grounder". The commit body says task-372, 374 and 384 "stay RUNNING". I found no grounder ruling of a route in the rulings file after RR-1270. The plan re-routes without that ruling, and it neither cites RR-1270 item 2 nor that commit. That is not a rule bypass (WAITS is not a finished word). It is a third, different route to what was deliberately left on hold.
- RR-1383 ruled task-99 and the row MB-96 "trued up to BUILT ... no build lane". The plan sets task-99 to WAITS (P:215). WAITS makes the build lane that RR-1383 cancelled launchable again (see regression#1).

The `dead` label. Nearly all the 23 cards carry the label `dead`.
- The 16 cards of the 2026-11-24 group, and task-90, 354, 372, 374 and 384, are labelled `dead`.
- RR-0852 (2026-12-06, "just label then as dead") named the cards 307, 308, 179, 187, 215, 217 and 236. In its Reading it said "The queue rows MB-18, MB-31, MB-86, MB-94 and MB-27 are not changed by this ruling."
- RR-0447 gave the label to cards "no longer needed or merged". RR-0462 made it the card's only label. RR-0659 reads it as "not valid work and is not counted".
- RR-0488 reads it as: "a card that finishes and is pushed moves on as normal to done, it is NOT labelled dead."
- So task-307, 308, 236 and the 16 are set live (WAITS) while labelled dead by the operator. For cards that did finish, the `dead` label is the mistake, not the status. The plan reads neither the label nor these rulings.

Change the plan to: Add a "why they were held" paragraph to the plan Description. It must cite RR-1270 item 2, commit bddcb8257, RR-0852, RR-0488 and RR-0659. For each of the 24 cards record whether it carries the `dead` label. In the card note, state "labelled dead by RR-0447/RR-0852/RR-0462" or "mislabelled dead, finished (RR-0488)". Do not change a card's status away from a held state until the operator rules on the dead label and on the P1 route together. Rewrite plan P1 so it asks both questions. For task-99, change the plan to use the route RR-1383 named, or list it under P1 with a word that is not launchable (OPERATOR).

### regression#3 MED: RUNNING on these cards was also the lane brief's "grounder owed" marker. WAITS hides that the output-review findings were never ruled.
Evidence:
scripts/analysis/backlog-lane.mjs:162 "A build or fix task needs GROUNDER.md even with zero findings."
scripts/hooks/check-lane-close.mjs:841 "no ${dirNote} holds a TASK file naming exactly"

The lane brief tells a lane that has findings to leave the task RUNNING with the words "grounder owed" until a separate grounder writes GROUNDER.md.
- On the cards I sampled, the lane folders hold FINDINGS.md or lens outputs and no GROUNDER.md. BL-HOOKS3 (task-381) and BL-LEGAL (task-389) are two of them. The last note on task-381 says "grounder owed".
- The plan's refused-card note (P:242) says the work landed and only the close check refuses. It does not say that for some cards the review step the check protects (a separate grounder) never happened.
- That is a real intention of the check, not a formality. WAITS plus "work landed" turns an unreviewed-output card into one that reads as waiting on nothing.

Change the plan to: For each of the 24, the lane writes in TRUEUP.md whether the lane folder holds GROUNDER.md, TRIAGE.md and the outputs that GROUNDER.md must rule. In the card note, add the sentence "separate grounder owed" for every card where it is missing. Put that fact in P1 so the operator rules on it, not just on "the close check is strict".

### regression#4 HIGH: The applied queue text can differ from the reviewed patch, and no check compares them.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:220 "It prints the station run and the queue row owed and writes neither"
docs/specs/00-architecture/137_mcqueue.md:209 "queue rows are written by the orchestrator on the board (RR-0690 decision 4)"
docs/specs/00-architecture/137_mcqueue.md:98 "The status line changes in the same commit as the work."
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:6 "Q2 reads one status word per heading"

Is the patch route within the rules? Yes in letter:
- RR-0690 decision 4 (the orchestrator writes queue rows on the board at launch and at fold, so lanes stop holding the queue files) is in Spec 137 section 7.1.
- Spec 137 rule 3 lets the lane and the orchestrator edit the same line.
- The reason it was ruled was the Files-line size and conflicts of four running lanes holding the McFrontend queue (the week-plan section C1 and the validation of the ten decisions).
- The validation of RR-0690 decision 4 said no gate compares the queue status with the card's.
- RR-0690 was "yes on condition that I validate each will work". The validation noted that the orchestrator edits the status line after the fold. It did not say the orchestrator applies a reviewed patch.

What earlier orchestrator-owed queue text went wrong on.
- The orchestrator-owed row text was left unwritten. The validation itself cites task-74 ("MF-104 queue row text not moved, by orchestrator instruction") and task-467 ("Owed: the MF-101 queue status line"). Both rows are on this sweep list as stale.
- RR-0688 item 29: the dated line owed under MB-94 (d) "was not on the board when the lane reached A3". The station then failed on "id-no-row:mig-338". The orchestrator called it "my miss (an owed record left until it blocked)".
- RR-0878 / task-503 and RR-0928/RR-0930 (task-522, task-188): hand folds. The operator's words were "we shouldnt be doing this every taks - follow the rules" and "Remember we were going to follow the rules and avoid this situation - this is two days in a row".
- The 1 December ruling at the 2026-11-19 note: the orchestrator had set task-62 WAITS to DONE by hand. The operator ruled "a task's status is changed only by the launch script (the take) and by the lane's own commits; the orchestrator does not edit a status by hand."

So the patch route puts about 57 rows of orchestrator-applied text at the single point where earlier orchestrator-owed text failed. The plan's Conflicts section (P:297-303) lets a failed hunk be rebuilt by hand from TRUEUP.md. That is unreviewed text.

Which check covers the applied result? None that reads the new text.
- Arm Q reads headings (Q2, Q3, Q5, Q6). The plan says "Arm Q reads headings only ... so it cannot move" (P:68 of the planner note, item 4). The same fact means arm Q cannot see a wrong Status line or a note put on the wrong row.
- The seven queue-reading tests that the plan runs after the orchestrator's commit are count-and-pin readers. They do not compare the applied text with the reviewed patch.
- The lane's own station run happens with the queue files unchanged, so it proves nothing about the patch.
- The patch is made with `git diff -U0`. Hunks that only add lines have no preimage line to anchor them. Those are the new Status lines for MB-26a to MB-26d, and the increments-table dated note. If another queue commit (MF-165 at task-578's fold, MB-124) lands between the patch and its apply, a zero-context add-only hunk can still pass `git apply --check` and land under a different row. Hunks that replace a Status line are anchored by the removed line.
- Review blind spot: the plan exempts docs/reports/reviews/task-583/ from the review diff (P:114). The review diff is the 29 cards only (P:281). The reviewer is "told through the context" to read TRUEUP.md and both patches. The patch text is not in the diff the reviewer is given. The check-lane-close range for the review does not include the patch bytes either.

Change the plan to: (a) Have the lane write in TRUEUP.md, for each queue file, the board head it was built against and the expected sha256 (git hash-object) of the file after the patch. The orchestrator applies the patch only on that exact head, before any other queue commit, then compares `git hash-object` of each file with the recorded value and `git diff -U0` of the result with the patch bytes. (b) Make the patch with 3 lines of context (not -U0) for add-only hunks, or give each add-only hunk a one-line anchor row id. (c) Forbid the hand rebuild in P:299-301. A hunk that fails is dropped and listed back to the lane, and the card closes with that row named as not applied. (d) Put the patch bytes into the review input (the plan can add the two patches to the context file the reviewer reads, outside the exempt folder) or name the reviewer's check of them as an acceptance line with a result. (e) Add to the close the line "applied text equals reviewed text" as a post-apply check by the orchestrator, recorded in the card's final summary.

### regression#5 MED: DONE on a Status line while the heading keeps an older word slips past arm Q3 and Q6. Spec 137 allows it, but it is the one place no machine check applies.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:89 "Reading older text. A heading that still carries an older status word"
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:183 "every DONE heading's block (up to the next"
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:6 "Q2 reads one status word per heading"

The rule text. Section 3 says in so many words that a heading with an older word is prior text kept and the `Status:` line is current. The plan follows it. Nobody reading the board (rule 13 shows the Status lines) is misled. A person reading the queue file itself sees a heading ending "— LATER" on MF-49 above a Status line that reads RUNNING in the file today and DONE after the patch. The spec covers it.

The gap.
- Q6 (done-fe-undeclared) is the check that every DONE MF row holds one "FE rows owned" line. It runs on DONE headings only.
- The plan's own open choice 2 says "MF-86 has no FE rows line today". MF-86 is among the rows the patch sets DONE (P:143).
- With the heading unchanged, DONE is reached with the FE-rows requirement never evaluated. The same holds for MF-49, MF-52 and MF-92 (those three have the line) and for any later heading flip.
- The plan names the invariant "the patch changes no heading", then relies on arm Q being green. That green is empty for these rows.

Change the plan to: For each row set DONE, the lane records in TRUEUP.md whether the row would pass Q3 and Q6 if its heading were flipped. For MF-86 it must say the FE rows line is missing and either list it for the operator or add the line (a dated note naming the FE rows owned, with the owner). Prefer a step in the plan: the orchestrator's queue commit flips the heading words on the DONE rows (the plan's open choice 2 undo) after the Status patch, so Q3 and Q6 run on them. If not, set MF-86 to BUILT, not DONE, until the FE rows line exists.

### regression#6 MED: Several rows' new BUILT or DONE word would hide a step the row's own text still owes. The "next:" field must name each one.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:69 "- A WAITS row names what it waits on inside"
docs/specs/00-architecture/137_mcqueue.md:78 "| BUILT | Built and committed locally; not yet pushed or not yet landed. |"

The plan's patch form for BUILT is "next: the row's done-condition check for DONE; task-N BUILT, folded at <sha>, on origin" (P:128). That is generic. For these rows it must carry the owed step, taken from the row text and the card:
- MF-52 (set DONE): "the owner y at the push (host-policy.ts); the operator reads the new sentences, turns on the portal's payment-method update and walks the page". Task-468's notes say the saved Stripe portal configuration needs the payment-method update feature on. The lane must read the card's DONE note for each part. If it cannot show each was done, keep BUILT and carry the step.
- MF-86 (set DONE): "the DB job of migration 336 (test-stack rehearsal, then the operator typed GO on dev); the operator saves the amounts in admin and walks the pages". Same rule. Task-466's own notes list the sandbox walk (its step 6). Check that migration 336 was applied on dev and the amounts saved.
- MF-87 (set BUILT): task-71 closes only on "the manual Stripe test-mode drill (RR-0529 item 3)" and the operator's admin save of the price ids and portal id (steps 4 to 6 of its plan). "next" must carry the drill.
- MF-101 (OPERATOR to BUILT): the operator names the going-live card for Apple sign-in on the device and the test push (RR-0573); acceptance 1 is after his device walk. The plan says "next keeps the operator's step word for word". Better, keep the word OPERATOR (see regression#7).
- MF-102 (BUILT): "a recheck of the search pages' shorter line is owed before launch (launch list)".
- MF-105 (BUILT): the plan already holds the operator's walk before DONE. Good.
- MF-116 (BUILT): part B is task-505 (LATER) and the operator decides it after the orchestrator brings him the measured number; "the walk read with the new log lines is owed by the orchestrator". The plan notes part B only in the Proof column.
- MF-109 and MF-111 and MF-114 (BUILT): MF-109's next says "the compute worker has no card yet". That is task-505. MF-114 waits on "the operator accepts a revised mock" in its own next; check that this happened (task-499 BUILT says yes) and carry the frame-rate walk for task-574 (it is in the operator list, P:253).
- MF-51 (BUILT): alert delivery is MF-59 (task-270, LATER). The lane re-reads the done-condition (P:141). The next must say the row's Done-condition is only part met.
- MF-113 (BUILT): the row says "a page card binds Option 1 after task-495". Check it.
- MB-114 (BUILT): the row says "owed before DONE: the push, then the 100-lot timing on dev by the orchestrator under the operator GO (RR-0686), then the operator accepts". Task-82's own note keeps the timing acceptance unticked until recorded (the O3 step). The next must say "O3 timing and the operator's acceptance owed before MB-38".
- MB-117 and MB-118 (BUILT): MB-118 names "migration 339 ... applied on dev only on the operator typed GO (task-143)". A dev job MB118-339 exists and the MB119-GO2 log shows 339 present, so this looks met, but the lane must write that evidence in the note. MB-117 follows task-130. Neither should read as if the operator's acceptance is done.
- MB-96 (BUILT): RR-1383 says the saved patch (an invalid state read as off at run time) is "not built" and a card for run-time fail-closed is registered "if the operator asks". The note must carry that, so BUILT does not read as "run-time fail-closed done".
- MB-120 and MB-121 (already BUILT): the next still says "task-124 and task-191 may now be planned" and "task-138 binds the page text". task-124 is DROPPED. The plan says only "a note only if the line lacks its commit". Correct the stale text in the same note.
- INC-6, INC6-MIG330, INC6-RECAP (set DONE): the plan marks the c1 to c4 lines as TO VERIFY. The row says the dev apply was "the operator types OPERATOR-GO INC6-MIG330 on dev". DONE needs the job log's PASS and the typed GO line quoted in the note.

Change the plan to: Add a column "owed step carried in next" to the row tables (P:138 and P:175). For every row above, require the lane to write the owed step (or the evidence it was done) in `next`. For rows with an operator action not shown done, set BUILT (not DONE) and keep the action in `next`. Edit the patch form at P:128 so a BUILT line names "owed: <step>" or "owed: none (checked <where>)".

### regression#7 MED: New BUILT rows would expire in 7 days and come back stale. BUILT means "not yet pushed", yet these are pushed.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:114 "Open rows expire in 7 days, unless the operator sets another date."
docs/specs/00-architecture/137_mcqueue.md:131 "A row that waits on a named event takes that event as its expiry."
docs/specs/00-architecture/137_mcqueue.md:78 "| BUILT | Built and committed locally; not yet pushed or not yet landed. |"

The plan's BUILT form is "expires D+7" (P:128). About 30 rows get a one-week expiry, and the weekly snapshot will list them as expired within a week. That regenerates the very problem this card removes. The plan also sets the BUILT word for rows pushed to origin and takes card status as the model ("avoids DRIFT under Spec 137 section 5 step 4a", open choice 3). There is no step 4a in section 5 (steps 4 and 5 exist). The BUILT definition does not fit pushed work. A mirror of the card word is still the less risky choice, because the operator's acceptance is what makes DONE.

Change the plan to: For BUILT rows awaiting the operator's acceptance write `expires when the operator accepts task-N DONE` (rule 12 event form). Reserve D+7 for rows that really have a dated step. Correct the "step 4a" cite to "section 5 steps 4 and 5". Add a plan line that the BUILT-but-pushed reading is a choice the operator can undo, and ask in P1 or the final summary.

### regression#8 MED: MB-86 FROZEN over-reads RR-0943 and RR-0852, and MF-73 and AV3-F-SPEC08-28 are left unclosed against acceptance line 5, which the planner did not reword.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:83 "| FROZEN | Held by an operator ruling. The ruling is quoted. No expiry. |"
docs/specs/00-architecture/137_mcqueue.md:131 "A row that waits on a named event takes that event as its expiry."

RR-0943 covers only the capture run and the one-time sameness check ("the capture and the sameness check are not needed now; validation comes later ... task-277 no longer waits on them ... its sameness test is deferred, not deleted").
- RR-0852 says rows MB-86 and MB-27 "are not changed by this ruling".
- The MB-86 row's heading covers "Per-scenario construction cost" and its Done-when has the cost answer key green on the 25 lots.
- The row also carries dated notes from 2026-12-08 (RR-0940, RR-0942, RR-0944) releasing six renovation cost lines. That work is live under the MB-86 row (task-79, task-97). A FROZEN word with expiry "none" would say the whole row is held.
- "validate later?" is a question mark, not a hold. Expiry none also drops the trigger for the later validation.

Acceptance line 5 (not reworded by the planner) asks that MF-73 and AV3-F-SPEC08-28 be "closed with that ruling quoted". The plan finds no proof and lists them for the operator (P:171, P:204). The plan is right not to invent a status, but it then does not meet the acceptance line it kept. MF-73's row waits on MB-94 (c) and the E-COST lines. MB-94's card is task-217 (DROPPED), but RR-0852 only labelled task-217 dead.

Change the plan to: (a) For MB-86 write FROZEN only for "the capture job and the sameness check", state that scope in the note and in `next`, and say "validate later: the one-time sameness check in task-277". Leave the rest of the row's status as it is. Alternatively use a word with an event expiry. (b) Reword acceptance line 5 so MF-73 and AV3-F-SPEC08-28 are "listed for the operator when no ruling is found", and say the same for MB-86's scope. (c) Add a Reading line to the plan about RR-0852's statement that MB-86 and MB-27 rows were not changed.

### regression#9 MED: Removing the task-278 dependency on task-124 drops the hold on carried pieces that are not dependencies of task-278.
Evidence:
scripts/analysis/backlog-next.mjs:40 "&& asList(t.fm.dependencies).every((d) => isDone(byId.get(d.toLowerCase())))"
scripts/analysis/backlog-next.mjs:5 "FROZEN and everything else blocks"

What the dependency held. Task-124 (CO.3, CoA display words registered in the text registry) is DROPPED under RR-1023. Its pieces were carried by dated notes: the "Can you build bigger?" wording for Options 1 to 3 went to task-132 (BUILT now), and the four CoA status words, the CoA copy EI-D7 and the "needs a minor variance" estimate go to task-276 (WAITS). Task-278's pass criterion (b) says every element shows a number or the exact pending word "Not yet evaluated". Task-278's dependency list has neither task-276 nor task-132.

Effect of removing it. In backlog-next a DROPPED dependency blocks forever ("everything else blocks"), so the old dependency kept task-278 not ready. Removing it takes away one of the blockers. The remaining blockers (task-272, 277 LATER, DRAFT-6 and DRAFT-15, which the graph shows as "unknown task ID", and BUILT-not-DONE dependencies such as 484, 485, 487) still hold the card out of the ready list. But the launch tool does not read dependencies at all (backlog-lane.mjs has no dependency check). Once the other blockers clear, nothing remembers the CoA words are on task-276. The card note and the plan say nothing of this.

A second risk: the plan edits the dependency with `--dep` set to the full list minus TASK-124. DRAFT-6 and DRAFT-15 are in that list and the graph can't resolve them. The CLI may reject the list or drop them.

Change the plan to: Replace TASK-124 with TASK-276 (its CoA words) in the list. Task-132 is BUILT, so add it only if the operator wants the wording proved first. Write the dated note with the RR-1023 quote and the carried-to ids. The lane runs `backlog task edit` on a dry copy first and checks the DRAFT-6 and DRAFT-15 entries survive (or list them for the operator). The AC 5 wording "dangling dependency ... removed" becomes "replaced by the card that carries its pieces".

### regression#10 MED: The four held MB rows are the right hold, but the plan leaves the twin rows inconsistent, and the McBylaws queue file belongs to the live lane's Files line.
Evidence:
scripts/analysis/backlog-fold.mjs:808 "The waiting cards (LATER or WAITS) with docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD"
docs/specs/00-architecture/137_mcqueue.md:220 "A lane is folded into the board with"

The facts. `git worktree list` shows Buildo-wt-mcdb496 on wf2/mcdb496 at 8594b9d84 (2026-12-07), not folded into the board. Its plan says "The push needs only the records commit: card notes and the queue notes on MB-113, MB-115, MB-116 and MB-119". Task-496's Files line is the McBylaws queue file itself. So that lane owns the whole file, not just four rows.

Is holding right? Yes. Writing those four rows on the board while the lane's own close edits them would conflict at its merge. The plan's choice is sound.

What else touches what the lane owns.
- The main patch edits other McBylaws rows in the same file, including rows next to the four (MB-114 sits between MB-113 and MB-115; MB-117 and MB-118 sit between MB-116 and MB-119). Zero-context patches that touch adjacent lines conflict in git when the lane later merges the board. The orchestrator's earlier queue commits (MB-122, MB-123) landed on the file while the lane was live, so the lane must already cope with board changes. The fold tool refuses a fold that changes a live lane's covered paths. The patch is applied by the orchestrator outside the fold, so that refusal never sees it.
- The McFrontend twin rows are in the main patch: MF-112 (task-494), MF-113 (task-497, "dev re-run MB119-GO2 PASS" given as proof) and MF-115 (task-495) go BUILT, while their McBylaws twins MB-115, MB-113 and MB-116 stay RUNNING on the same evidence. Readers see the pair disagree for as long as mcdb496 stays open. MB-119 and its twin row have the same split.
- No deadline: the hold runs until the lane closes, and that lane has been idle since 2026-12-07.

Change the plan to: Add a line to the Conflicts section: the main patch edits the McBylaws queue file while mcdb496's Files line names it; the orchestrator must tell the mcdb496 lane (by text) before applying, and the lane merges that board commit before its close. Either hold MF-112, MF-113 and MF-115 with their twins (move them to the held patch) or add a dated note on each saying "twin MB row held for lane mcdb496". Put in P2 a date or an event (mcdb496 folded) by which the held patch is applied or the lane is retired, and list the four rows in the operator list until then.

### regression#11 MED: Acceptance lines 1, 2, 3 and 7 now ask for less than the operator approved in RR-1377 item 2. Acceptance line 5 asks for more than the plan delivers.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:98 "The status line changes in the same commit as the work."
docs/specs/00-architecture/137_mcqueue.md:209 "queue rows are written by the orchestrator on the board (RR-0690 decision 4)"

I compared with the registered card (commit 1c5644b91, task-583 file). The operator's word was RR-1377 item 2: "One new records card to true up the stale queue rows" (orchestrator reading, RR-1377). The registered lines asked that rows and cards read their true status. Weakenings, exactly:

1. Line 1. Registered: "Every McFrontend row whose card is BUILT or DONE reads so, each with the fold or landing commit id." Now: the same words, then "The row texts are the lane's reviewed patch ... written on the board by the orchestrator at the fold." The test moved from "rows read so" to "a patch exists". The card can close with every MF row still stale if the orchestrator does not apply it. No acceptance line requires the apply.
2. Line 2. Registered: every McBylaws row and table row "reads so with its commit id" including MB-113 to MB-119. Now MB-113, MB-115, MB-116 and MB-119 sit in a held patch "applied once the orchestrator has closed or retired lane mcdb496". The card can close with four named rows not changed. The line also says "Same patch route as #1", which carries the line 1 weakening.
3. Line 3, two weakenings. (a) Registered: "task-496 and MB-115 are closed against job MB119-GO2 ... with task-571 named as the live successor". Now task-496 is "not touched" and its close is listed for the orchestrator. The live worktree justifies not touching the card. The AC still dropped a part of what the operator approved. Put it to him as a change. (b) Registered: "set to its true status". Now "Where the close check refuses BUILT or DONE ... the card is set to WAITS instead". The plan itself says the true status is BUILT. WAITS is not it (regression#1, #2).
4. Line 7. Registered: "the queue's own checks and the card checks are green". Now: "arm Q on both queue files with the patch applied in a scratch index, and the card checks". The queue's own checks that read the real files (the seven tests and the promises check) run only after the orchestrator's commit, outside this card's close. The arm Q run cannot see a Status line (regression#4).
5. Line 7 first sentence: "No queue row or card changes status without a commit id or a quoted ruling beside it." Rows MB-26a (LATER parked), MB-88 (expiry event), MB-90 (WAITS until task-146 is BUILT) and MB-95 rest on RR-1376 decisions 2 to 4 and RR-1384 item 1. The plan itself calls these "orchestrator decisions quoted as sources, not rulings". That does not meet the sentence's "quoted ruling".
6. Line 5 (not reworded, so it asks more than the plan does). It asks MF-73, AV3-F-SPEC08-28 and MB-86 be "closed with that ruling quoted". The plan lists the first two for the operator and sets MB-86 FROZEN.

Change the plan to: (a) Add an acceptance line for the apply: "the orchestrator's queue commit applies QUEUE-ROWS.patch to the head named in TRUEUP.md, and the result hash equals the recorded hash; if not applied, the card stays BUILT and the final summary lists the rows not applied". Reword lines 2, 3 and 7 so the held rows, the task-496 close and WAITS appear as listed exceptions with the operator's word asked (RR-1018 style) instead of silently. (b) Reword line 5 for the three rows. (c) For line 7 name the seven queue-reading tests and the promises check as run by the orchestrator after the apply, with the result recorded in the final summary. (d) Put the operator's word on items 3a and the WAITS choice in P1, since they depart from what he approved.

### regression#12 LOW: The INC-6c row's open m-8 card list names cards this card changes.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:67 "A WAITS row names what it waits on inside"

P:182 sets INC-6c to WAITS with "next names the open m-8 cards" and lists task-91, 93, 95, 99, 101 and others. This card sets task-91 DONE (P:212) and task-99 to WAITS or BUILT, so the list would be wrong the day it is written. It also names task-282 as the switch-on proof.

Change the plan to: Write the INC-6c next field after the card moves, from the cards' final statuses. Drop task-91 (DONE) and say task-99's state as the plan finally sets it. Have the lane re-read the m-8 list at write time.

### regression#13 LOW: Plan P1's route (an owed line on task-584) is on a card about a different subject, and the earlier owed ruling was a grounder's, not an owed line.
Evidence:
scripts/hooks/check-lane-close.mjs:808 "a ${type} task closes only with an @lane-<name> assignee"

P:256 recommends "an owed line on the existing tooling card task-584 for a one-time listed close of cards launched before the close check (RR-1018)". Task-584 is TOOLS.STATION: a change to the mock comparison tool alone does not void a station pass (RR-1378, RR-1380). Its Files line does name scripts/hooks/check-lane-close.mjs, so it could carry a change there, but its text says nothing of old lane cards. Commit bddcb8257 already said the route is "to be ruled by a grounder". No such ruling is in the rulings file. A one-time listed close changes what the check accepts on a protected path, so the check's own intention (RR-0672: no tool gets round the intention of a rule) needs the operator's word, not a line on a station card.

Change the plan to: In P1 say the route is not yet ruled, as bddcb8257 said; recommend a grounder ruling first (RR-0672). Name task-584 only if the grounder agrees its scope fits; else a card the operator names. Do not call task-584 recommended in the plan.

### regression#14 NIT: The plan's rule cite for DONE stamps and one reference are slightly off.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:98 "A lane and the orchestrator can edit the same line"

The plan cites rule 3 as support for the patch route. Rule 3 supports who may edit. It does not say the edit may come later than the lane's commit without a check; that comes from RR-0690 decision 4. Also "Spec 137 section 5 step 4a" does not exist (see regression#7).

Change the plan to: Cite rule 3 and RR-0690 decision 4 together, and say that "applied later by the orchestrator" is the plan's own design, not a rule.

regression: 14 findings

UNVERIFIED
- I did not run any check or read each of the 60 rows' full text. I read the Status lines of every MF row in the sweep, the MB rows listed, and the full text of MF-52, MF-86, MF-87, MB-86 and the INC-6 block. Other rows' owed steps in regression#6 come from a keyword search of their notes, not a full read. The lane must read each.
- Whether MF-52's and MF-86's operator steps (portal payment-method update, price amounts saved, migration 336 on dev) were done. Task-466 and task-468 are DONE, which suggests the operator accepted them, but I did not find a note saying each step was done.
- Whether a grounder ruled the route for the 23 old cards after commit bddcb8257. I searched the rulings file after RR-1270 and found none; I did not search the lane folders.
- Whether the `dead` label was added to each of the 21 cards by RR-0447/RR-0852 or by a later sweep. I read the labels and the rulings text but not each card's label history. task-99 is not labelled `dead`.
- The behaviour of `git apply --unidiff-zero` for add-only hunks after an insertion elsewhere is my reading of how git matches hunks. I did not run it.
- Whether `backlog task edit --dep` accepts DRAFT-6 and DRAFT-15. The dependency graph prints them as "unknown task ID". I did not run the CLI.
- Whether the O3 timing on task-82 and the going-live step on task-467 were done after the dated notes I read.
- The mcdb496 lane's own plan text. I read only the Files line and one plan line of task-496, plus `git log` of its branch. Whether it plans to edit rows other than the four was not checked.
- The board head moved from 9a0366fe1 to 3826e1dfb. I saw only the two board-edit commits; whether queue rows changed in that gap is not checked.
- The statement that nothing waits on the P1 cards beyond the operator route rests on the plan's own text (P:255-257). I did not check each card's dependencies.