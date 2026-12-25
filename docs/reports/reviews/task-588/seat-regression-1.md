### regression#1 HIGH: The plan never cites RR-0998 or the 2026-12-09 removal route, and leaves decision-232 ("label only, nothing archived") standing

Evidence:
scripts/analysis/backlog-decision.mjs:67 "supersedes = '', groups = '', specAmending = ''"
scripts/analysis/backlog-decision.mjs:47 "backlog-decision: refused, duplicate of"

P: line numbers count from the "Ticket:" line as P:1.

**What the old rulings said.**
- RR-0447 (2026-11-24) says to label cards dead. Decision-232 records it with the words "Label only, nothing archived".
- That sentence is the orchestrator's reading, not the operator's. The operator's words were "(1) all tasks that are no longer needed or merged are given the label dead".
- RR-0462 says "nothing is moved between columns, archived or deleted by (2)". RR-0488 and RR-0852 ("just label then as dead") say the same.
- RR-1019 (2026-12-09) says "yes drop the dead engine cards - if they are dead". The operator chose DROPPED and kept the cards there. The six engine cards are 189, 187, 217, 179, 215 and 131.

**What the plan skips.**
- RR-0998 (2026-12-09) is the ruling that actually reversed label-only: "I beleive they are all dead and can be removed from teh board with limited review".
- Lane mcrecords534 (task-534 S5) wrote DEAD-CHECK.md: 221 dead cards, 56 held back, 165 "removable". It left the removal itself to the operator.
- The grounder route-rs1209 then ruled on the removal route. It corrected the hold list (266, 317, 412 and 419 are pinned by tests and data; about 9 more have open dependents). It said "RR-0998 is later and covers" the label-only reading, and to mention that in the commit.
- Its route: an open card is set to DROPPED first, with a dated note quoting RR-0998 verbatim, then archived. A finished card is archived only.
- The plan cites RR-0998 nowhere. The word RR-0998 does not appear in the plan.
- P:25 lists RR-0447 as "label only, nothing archived; decision-232" and leaves it there.

**Does RR-1405 replace it?**
- RR-1405 ("yes" to archiving the safe ones after a reader check) does replace it for the safe set.
- The plan records it in a new decision (P:166) whose text "names no card id". It does not say that decision-232 and the RR-0462 and RR-0488 readings are superseded.
- The decision tool has a `supersedes` field in `writeDecisionBody` (line 67) but no command-line flag for it. The plan can only put the words in `--text`.

**Do the plan and DEAD-CHECK agree?**
- Mostly: both exclude cards with dependents or test readers.
- DEAD-CHECK called 379, 385 and 409 "removable". The plan holds 379 and 409 by default (see regression#3).
- The plan departs from the route in one way. Its 10 LATER cards are archived as LATER, with no DROPPED status and no RR-0998 note. It does not say it is departing.
- It never uses RR-0998's own limit: a card with "the only record of a ruling or an owed item" is held. That limit is the one that bites (see regression#2).

Change the plan to: cite RR-0998 beside RR-1405 as the ruling the archive rests on. Write in the decision text that it replaces "label only, nothing archived" of RR-0447, RR-0462 and RR-0488 for the archived set only. State that the other 196 stay under the label-only practice. Either follow the route-rs1209 form (open cards DROPPED with a note quoting RR-0998, then archived) or name the departure and why. Say in the commit message that RR-0998 and decision-232 are reconciled.

### regression#2 HIGH: Archiving 426 and 428 (also 405, 415, 417) would bury operator-ruled work still owed, and the id-by-id ruling check cannot see it

Evidence:
.claude/workflows.md:57 "one Cross-read Adversary checks the fold PAIRWISE"
.claude/review-templates/README.md:130 "Packs are verbatim copies of the rule lists the handbooks hold"
scripts/analysis/backlog-decision.mjs:3 "appends the M-246 dated note to each named task"

**Why the grep misses them.** P:171 and the acceptance line #5 test each id against the rulings file. Several rulings name a card by title, not by id.

**task-426 (WORDING.CROSSCHECK, LATER).**
- The operator ruled on 2026-11-21: "Yes change the working - obviously", and the rulings file records "Ruled: yes, the other copies of the cross-check wording are changed".
- The id 426 appears nowhere in the rulings file.
- The card takes over six findings that the task-419 grounder deferred to it.
- The work is not done. `.claude/workflows.md:57` still requires the Cross-read Adversary (also :106 and :146), and `packs/spec08.md` still does.
- The phrase "Yes change the working" is in no decision record and no spec. The only repo copy is on the card.

**task-428 (MCFIX.CLEANUP, LATER).**
- The operator said "Mcfix cleanup is approved" on 2026-11-21. The approved plan is MCFIX-CLEANUP-PLAN-v1.
- Part 1 of the card is the board status moves for 385, 397, 400, 404, 371, 377, 403, 413 and 420. Part 2 removes 45 unused pack files and the README section.
- Part 2 is still owed: the packs folder holds 45 files today and the README section is still there.
- Task-588 repeats part 1 for 377 without naming 428 as the owner (see regression#5).
- Like 426, "Mcfix cleanup is approved" is in no decision record. Archiving 428 deletes the only repo record of that approval.

**tasks 405, 415 and 417.**
- The approved cleanup plan files all three under verdict (e), "needs an operator decision". Task-405 and task-417 are recommended to merge into task-386, not to die. Task-415 is filed as a "deferral candidate".
- Task-405 was ordered by the operator on 2026-11-20 ("Add this as Mcfix Z tasks"). It is the owner named in fourteen cards' notes, including task-366's (it "closes with its grounder file under task-405").
- The label dead on these cards comes from RR-0447's blanket "should cover all the McFix-labelled cards". It does not come from a per-card verdict that the card is dead.

**The rule the plan skips.** route-rs1209 required decision records before any card that holds the only record of a ruling is archived. It named 2, 314, 325, 432, 77 and 131. The plan applies no such test to these cards.

Change the plan to: leave 426, 428, 405, 415 and 417 out of the archive. Add a condition 4 to the safe test: no operator ruling in the rulings file, found by id or by the card's title or purpose words, is carried only by this card and still unbuilt. Add the check that the ruling is in a decision record. List the five cards for the operator with these reasons. If the operator wants them gone, first enter the decision records (the two verbatim quotes above) and re-home the owed work (the 45 packs, the three wording copies) on a live card, per RR-1018.

### regression#3 MED: task-379 and task-409 are left "by default" but the plan states both outcomes, and the history says leave them

Evidence:
src/lib/parcels/report-compute.ts:146 "materializeRows([request], { config, lookups })"
src/lib/massing/geometry.ts:14 "export const STORY_HEIGHT_M = 3.0;"

**The plan is undecided.**
- The Description lists 29 and says "the plan's grounder rules whether they stay".
- P:271-272 and P:57 give both 27 and 29 with expected counts for each.
- Acceptance line #5 does not decide it.

**Task-379 (ENGINE.ENTRY).**
- The 2026-11-20 ruling reads "task-379 kept, cut scope".
- The approved cleanup plan files it as verdict (d): "shrink to the C1 lock only".
- Checkers B and C record that "the parity lock is owed to task-379".
- The plan's own task-377 text (P:119) repeats that. The line at `report-compute.ts:146` is the live defect: the route passes two of four context keys.
- Archiving the owner of an owed item breaks RR-1018 for task-377, and task-445's note still names 379 as LATER.
- Its label dead came from the 2026-11-24 blanket (RR-0447), not from a ruling dropping it.

**Task-409 (FIX.STOREY).**
- The operator approved "Task 409, storey heights, is in Increment 1·B" on 2026-11-20.
- The approved cleanup plan files it as verdict (a), "still needed as written".
- The typed `STORY_HEIGHT_M = 3.0` is still in `geometry.ts:14`.
- Task-396 (OPERATOR) names 409 as owner of its eight storey-height CONFLICT findings ("task-409, unbuilt").
- Dead on the blanket label only.

**The other nine ids.** Word-bounded checks of the rulings file, both queue files, docs/specs and backlog/docs found no revival or carry line for 385, 400, 403, 405, 413, 415, 417, 426 or 428. The pieces that do exist are covered in regression#2 (426, 428, 405, 415, 417) and regression#4 (385). Tasks 400, 403 and 413 are genuinely done elsewhere: 410's chunk check covers 400, and 406's exempt globs cover 403 and 413.

Change the plan to: decide now that 379 and 409 stay. Make the archive list 27 before the 5 in regression#2 come off (22 after). Remove the "29 or 27" branch from P:171, P:184-190 and P:271-272. Add one line on each card's operator-list entry quoting the keeping ruling.

### regression#4 MED: Task-385 is archived as LATER although the same 2026-11-20 approval the plan uses for 377 ruled it dropped

Evidence:
docs/specs/00-architecture/137_mcqueue.md:166 "every FROZEN or DROPPED row has a quoted ruling"

**The inconsistency.**
- P:23 quotes the approval: "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded".
- The plan uses it to move 377 (P:152).
- For 385 the plan does the opposite. Operator list item 6 (P:243) says "approved as dropped on 2026-11-20 but reads LATER. Default: archived as it reads; restore and drop on his word".
- He has already given his word.
- The approved cleanup plan says DROPPED for 385, 397, 400 and 404. Card 428 was to do it.
- Task-397 and task-400 already read DROPPED. Task-404 is left because specs name it.

**Why it matters.**
- An archived card is read-only. Dropping 385 afterwards needs restore, edit, archive.
- Archiving a LATER card whose DROPPED ruling is unexecuted hides the drift from the weekly check. That check lists rows against the "quoted ruling" for DROPPED, and the archived card is no longer in its folder.
- The card also still reads LATER, so it sits in READY until it is archived.

Change the plan to: treat 385 as 377 is treated. Set it DROPPED first with the 2026-11-20 "approved" quoted in a ruling line, then archive it. Or, if you will not touch its status, leave it out of the archive and list it. Do not archive a card whose unexecuted drop the operator has approved.

### regression#5 MED: 377 to DROPPED is defensible, but the plan's evidence for it is wrong, and it duplicates card 428 and leaves untrue lines on the card

Evidence:
docs/specs/00-architecture/137_mcqueue.md:84 "Closed by an operator ruling. The ruling is quoted. No expiry."
docs/specs/00-architecture/137_mcqueue.md:77 "The work landed and the evidence exists"
scripts/hooks/check-lane-close.mjs:1301 "if (!finished.has(status)) continue;"

**What is sound.**
- Spec 137 has nine words and no "superseded".
- "Superseded" versus "dropped" appears in one sentence, but it is the orchestrator's wording, pasted back and approved as put ("Recommended yes"). It is not a distinction the operator drew.
- The approved cleanup plan (verdict (c)) says "DROPPED for 385, 397, 400, 404 and for 371, 377 ('closed superseded', MD:1610)". The operator approved that plan, so DROPPED is the ruled route.

**What is wrong.**
- P:23 says task-371 "already reads DROPPED on it". The history says otherwise. Task-371 went to DROPPED on 2026-11-22 under RR-0385 ("I agree with the task chages and removals"), after the 2026-11-20 note said "No status is moved by hand". A later note withdrew a first attempt. It is a different ruling, not this approval.
- Card 428 is the registered owner of the 371 and 377 moves. The plan neither names 428 nor says it is overtaking part 1 of it.
- RR-1270 item 2 shows the operator prefers built over dropped for cards with landed work. Task-377 has landed commit 9dc3f9ee9 ("evidence only"). Spec 137:77 would read that as DONE (the close check refuses it). The plan's text must say why this card is different: the operator ruled closed superseded on this exact card, and nothing was built.

**Conflict with task-583.**
- Design ruling A1 puts the cards the close check refuses at OPERATOR. A5 leaves task-236 untouched because it has "no drop ruling". For 377 a ruling does exist, so A5's reason is met.
- But the route is the operator's point 1 on task-583 (RR-1400), and the plan keeps it unruled for the other 14 cards (P:239, item 7). It then rules it for one.
- The plan makes the same exception only by quoting the ruling in the card text (P:152). Say so in the plan.

**Lines left untrue.**
- Task-377's Description carries "Grounded: landed in part ..." and "Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled".
- Once the card reads DROPPED, the Recommendation line is untrue. The plan rewrites the whole description with `-d` anyway (P:152), then leaves both lines.

Change the plan to: give the true basis for 377 (the approved cleanup plan line for "closed superseded", RR-0385's route for 371, and the 2026-11-20 approval), not "task-371 already reads DROPPED on it". Name card 428 as the card the move overtakes. State why RR-1270 item 2 does not apply: nothing was built, the commit is evidence only. In the same `-d`, rewrite the Grounded and Recommendation lines so the DROPPED card does not say "leave at OPERATOR". Keep the stay-at-OPERATOR fallback of P:152.

### regression#6 MED: The edit to task-496 would conflict with the unfolded commit 8594b9d84, and the plan does not preserve what that commit holds

Evidence:
docs/specs/00-architecture/137_mcqueue.md:220 "A lane is folded into the board with"
scripts/analysis/backlog-fold.mjs:483 "if (!p.startsWith('backlog/tasks/')) continue;"

**What the commit holds.** `git show 8594b9d84 --stat` shows two files:
- the card, 5 changed lines. It changes the updated_date line (2026-12-07T14:04 to 14:21) and appends the "2026-12-07 stage 1 build" note with six recorded deviations;
- `docs/reports/reviews/task-496/context-r2.md`, 1230 lines. The board has only context-r1.md in that folder.

**What the plan does.**
- It does not merge the branch.
- It makes `-s OPERATOR` (a status and updated_date change), a `-d` rewrite and an appended note on the same card (P:159-162).
- A later merge would conflict on the updated_date line and at the end of the notes. The fold refuses a card edited on the board since the branch point (137:220, R9).
- P:158-162 says the commit "stays on branch wf2/mcdb496" and nothing more.
- Nobody has said the branch will be kept. The stage-1 note, with the six deviations, is on no board card (I counted 0 matches for "stage 1 build"). If the branch is pruned, the note and context-r2.md are lost.

**What the ruling protected.**
- Task-583 design ruling F2 said "task-496 is not touched" because its close went through lane mcdb496's records commit.
- RR-1404 then retired the lane. Its own reading says the card "joins the records card for the old cards" and its status "is not edited by hand".
- So touching 496 is allowed. But the protected content, a card note and a review context file, must not be lost, and the plan's new Grounded line does not mention them.
- F2's intended end state was BUILT with task-571 named. The plan chooses OPERATOR. State why, citing the leg-3 refusal.

Change the plan to: before editing task-496, either cherry-pick 8594b9d84 into the lane worktree (note and context-r2.md) so the card edit applies on top of it, or copy the stage-1 note and its six deviations verbatim into the dated note and add context-r2.md as a record. Put in the final summary that branch wf2/mcdb496 must not be merged or pruned without a decision, and that a merge would conflict. Say why OPERATOR replaces F2's BUILT.

### regression#7 MED: The UNRESEARCHED acceptance line on task-545 is too broad for the existing rule and misses the test it would break

Evidence:
docs/specs/02-web-admin/126_maxbld_surface_standard.md:398 "A draft may be honestly incomplete, and the incompleteness is counted."
src/tests/surfaces/surface-conformance.logic.test.ts:1273 "UNRESEARCHED needs none; every other 0 does"
src/tests/surfaces/surface-conformance.logic.test.ts:1333 "expect(E.pageSettingBounds({ debounce_ms: 'UNRESEARCHED'"
scripts/surfaces/screen-checks.mjs:216 "SV-DESC ${id}: ${n} UNRESEARCHED left"
scripts/surfaces/emit-mobile-surfaces.mjs:62 "Only numbers are judged: a config holding only UNRESEARCHED keys"

**Why the word is allowed.** Spec 126:398 lets a field the schema marks `x-draft-optional` carry the literal `UNRESEARCHED`, and nothing else. The registry counts it. Spec 126:960 and FE-31 say "UNRESEARCHED fails the gate" for converted pages. That split was drawn on purpose.

**The existing refusal.**
- For converted surfaces, `screen-checks.mjs:216` already refuses it through the descriptor validator's `unresearchedCount`.
- Phone slices come only from converted surfaces.
- So the gap is narrower than the card says: the question is whether that count reaches config page settings and whether a planted-defect test proves it. I did not run it.

**Task-395's decision.**
- Task-395's own card says to refuse it with a planted-defect test.
- The commit that built the card, 4ad8c840e, deliberately added the test "UNRESEARCHED stays a countable state and needs no bounds". It is now at line 1273 of the conformance test.
- Line 1333 pins that `pageSettingBounds` returns no problem for a config of only UNRESEARCHED keys.

**What the planned line would break.**
- The planned text (P:146-147) says the schema or emitter "refuses it for every registered page setting".
- The conformance test and the emitter's own contract both pin the opposite for the draft case.
- The planned text names only one test to change, the `lookup_stale_ms` case. The `pageSettingBounds` case would also fail.
- Three descriptors hold UNRESEARCHED in registered page settings: overlay_search_permits_sheet, admin_lead_feed and admin_parcel_cost. Each has debounce_ms and min_query_len as UNRESEARCHED, with `logic_variables` empty.
- None is a converted phone slice (admin_parcel_cost is "parked"). A schema-level refusal would break all three, which are meant to hold the word.

Change the plan to: narrow the line. It should refuse UNRESEARCHED only in a surface that reaches a phone slice, meaning a converted surface whose descriptor declares the mobile platform. It should state that draft descriptors, including the three named above, keep the word under Spec 126:398. It should name both tests to change (conformance :1273 and :1333), say what the planted-defect test builds (a converted mobile descriptor with one page setting set to the word), and add that the 4ad8c840e decision was deliberate and is being reversed for converted slices. Record the 4ad8c840e reversal in the note on task-395, not only on 545.

### regression#8 LOW: Leaving the Grounded and Recommendation lines on the 14 cards is mostly right, but the "Separate grounder owed" text in task-583's notes goes stale and the plan does not say so

Evidence:
scripts/analysis/backlog-next.mjs:53 "['Grounded:', 'Recommendation:'].filter"

**What I read.** I read task-366, 376, 395, 90, 384 and 372 with the card tool.
- The lines say the refusing leg "is not traced (leg 4)" or name leg 3. They are about the close check, not the review.
- "Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled" is still true. RR-1403 answers only the review part (P:59 says so).
- So the plan is right that the lines stay true.

**What goes stale.**
- Task-583's dated note on at least 354, 366, 376, 389, 411, 373 and 90 says "Separate grounder owed (no GROUNDER.md in the lane folder)". That is prior text.
- After this card, a separate checker has ruled each card, though not by lane GROUNDER.md, and the close check still wants that file. A reader sees "owed" and "ruled" with no link between them.
- The plan's note form (P:61) says only "Status unchanged". It does not say what part of the earlier "owed" is now answered.

Change the plan to: add one sentence to the note form: "the 'separate grounder owed' of the task-583 note is answered in part by this separate checker; the close check's own GROUNDER.md is still absent". Keep the lines as they are, and say so in the final summary (open choice 3).

### regression#9 MED: Keeping the archive off the Files line is allowed by the code, but it leaves the final list unreviewed, and the plan's own alternative fits under the size ceiling

Evidence:
scripts/hooks/check-lane-close.mjs:831 "!p.startsWith('backlog/') && !coveredBy(entries, p)"
scripts/hooks/check-lane-close.mjs:190 "expected: covered.filter((p) => !matchesAny(exempt, p)"

**It is permitted.**
- A backlog path is exempt from the outside-Files refusal (line 831).
- An uncovered backlog path is only "optional" in the coverage set (line 190).
- So nothing in the check refuses it. No earlier card moved this many files, so there is no closer precedent.

**Where it comes close to RR-0672.** RR-0672 allowed the improvements "as long as these dont circumvent the interntion of the rules". The intent here is that the review sees what the close demands.
- The 285,000 to 55,000 drop (P:214) comes from taking the whole archive out of the review.
- The reviewer gets ARCHIVE-PROOF.md (equal blob ids). Nobody independent sees the final id list.
- The reader check ran at head e35115740. The lane recomputes at its own head (P:171) and writes the list itself. A card that "no longer passes" is dropped, but a new one cannot be added by anyone else.
- The plan's own alternative, the 29 paths on the line, comes to about 305,000 with stop 350,000. That fits under the RR-1270 item 1 ceiling. There is no size pressure that forces the omission.
- RR-1405 said "after a reader check". The check that exists is the seat's, on a different head.

Change the plan to: keep the archive off the Files line only if the reviewer is also given RECOMPUTE.md and a diff of the final list against SEAT-ARCHIVE's 29 (or the final 22 under regression#2 and #3). Add an acceptance line: the final list must be a subset of the list the reader check passed. A card the lane adds, or whose verdict changes to "safe", goes to a separate reader before it moves. State in the plan that the 305,000 form fits under the ceiling and was set aside by choice, and why.

### regression#10 MED: The record can read as fully reviewed, because only 4 of the 15 per-card texts say findings were ruled by class

Evidence:
docs/specs/00-architecture/137_mcqueue.md:164 "It marks UNVERIFIED where it cannot tell, and does not guess."

**What the checkers wrote.**
- Checker A (CHECKER-A.txt:31, :141): "I did not rule all 178 one by one"; 178 for task-366, 162 for task-376, 70 for task-383.
- Checker B (:3, :127): about 200 for task-389, 121 for task-373, 232 for task-411; "~190 low-severity lens lines per card I ruled by class".
- Checker C (:3, :132): 325 for task-395, 129 for task-374, about 150 for tasks 378 and 384; "I judged them process-only without opening every output file".

**What the plan says.**
- It states this on four cards only: 366 (P:72, 178 "never ruled by a separate grounder"), 376 (P:80, "the 162 lines one by one"), 411 (P:101, "about 190 lines ruled by class"), 395 (P:124, "325 findings by class").
- It is silent on 354, 372, 373 (121), 374 (129), 378, 381, 383 (70), 384, 389 (about 200) and 90, and on 377 (VERIFY.md C2 to C4 read only through REPORT.md).
- The Description says three checkers "ruled the 15 cards against today's code" and "No HIGH defect is live", with no general caveat.

**What the operator asked.** RR-1403 asked for review "with a seperate checker". The orchestrator's reading was that each checker "rules that card's own review findings where they exist". That did not happen for hundreds of lines.

Change the plan to: add a standing sentence to the note form (P:61): "the checker ruled the named and the HIGH, MED, code-level findings; the remaining lens findings were ruled by class or not read, count N". Put the count on every one of the 15 cards, copied from the checker text. Add to the Description: "No HIGH defect is live among the findings the checkers read", not "against today's code". Add to acceptance line #2 that every note names what class of findings was not ruled one by one. If the operator meant a finding-by-finding ruling, list that as an open point.

### regression#11 LOW: The counts others read change, and five dead LATER cards stay in READY, so the dead label still does not mean "not counted"

Evidence:
scripts/analysis/backlog-next.mjs:44 "!['DONE', 'DROPPED', 'MERGED'].includes(status(t))"
scripts/analysis/backlog-lib.mjs:77 "for (const [sub, draft] of [['tasks', false], ['drafts', true]])"

**What changes.**
- `readItems` reads only `backlog/tasks` and `backlog/drafts`, so every list built on it loses the archived cards.
- READY 85 becomes 79 as six dead LATER cards leave (379, 385, 403, 405, 409, 428), or 80 or 81 once the cards in regression#2 to #4 come off. The plan's expected figures (P:196-200) assume 29 or 27.
- Backlog-brief prints "(no such task or draft file)" for a dependency on an archived card, and does not fail.
- The weekly check (Spec 137 section 5, step 2) reads "the card folders". The spec names `backlog/tasks` and is silent on the archive. An archived card with an unexecuted ruling falls out of it (regression#4).

**What stays.** RR-0659 says dead cards are "not vaild" and not counted. After the archive, 196 dead cards remain and some are still READY: 404, 429, 434, 443 and 447. The plan says nothing about them or about the weekly snapshot.

**Nobody pins the figures.** The seat found no count pin anywhere. The tests that read the live board (proof-slice, report-page TG2 and TG3, mcadopt-cards, rule-lists) need ids that are not in the list.

Change the plan to: add to the final summary that the READY drop is a correction (cards a dead label never kept out of READY), and list the dead cards still READY. Add one line to the operator list that Spec 137 section 5 reads `backlog/tasks` only, so archived cards drop out of the weekly check, and that a first-use note on the archive in Spec 137 is advisable (route-rs1209 line 147 said so).

### regression#12 LOW: No dated note goes on the 29, against the earlier practice of recording a ruling on each card it names

Evidence:
scripts/analysis/backlog-decision.mjs:55 "tasks, specAmending: a['spec-amending'] });"

**The earlier practice.**
- Every decision record says "the dated note (M-246) is on each task it names". `backlog-decision.mjs --tasks` does that (line 3).
- The 2026-11-20 approval was noted on 371, 377, 385, 409, 400 and 404.
- Task-583 and M-246 notes work the same way.

**What the plan does.**
- It notes none of the 29 (P:170 and open choice 9, P:279): "an archived card is read-only", "the history is in the archive commit and on task-588".
- The decision text "names no card id" (P:166).
- That is a defensible choice. But it means the 29 cards carry no sign of why they left the board, and `--tasks` on any later ruling will fail on them. The tool dies after writing the decision file ("decision written, but the dated note on X failed").

Change the plan to: keep the choice, but state in the archive note on task-588 and in the final summary that the 29 (or final) ids carry no note, that any future ruling naming one needs restore, edit, archive, and where the id list is. Make the same one-line statement in the decision text without naming the ids.

regression: 12 findings

UNVERIFIED
- I ran no card-tool write, test, script or database command. Whether `backlog task archive` leaves each file's text and the MERGED status line unchanged is untested.
- I did not check whether `unresearchedCount` in `src/lib/surfaces/generated/validate-descriptor.mjs` counts config page settings. If it does, the UNRESEARCHED crash is unreachable today and the task-545 line is mostly a missing planted-defect test.
- The state of 415, 417 and 403: I read their descriptions and the approved cleanup plan's verdicts, not their completion on the board. The packs count (45) shows 428's part 2 is unbuilt. Whether 417's nine unaddressed outcomes were later cleared by task-410's own fixes is not checked.
- Whether card 426's three wording copies (workflows lines :57, :106, :146; spec08 pack :35, :46) are the only ones. Spec 119's copy was not located.
- How the card tool, the board browser and `task list --ready` treat an archived dependency (the seat marked this UNVERIFIED too).
- Whether the weekly snapshot reads `backlog/archive`: Spec 137 section 5 says "the card folders" and names no job.
- P: numbers are lines of `backlog task view task-588 --plain` with "Ticket:" as P:1. The rulings file lines I cite (2309, 2393, 2546, 3363, 4514, 5291, 5414, 6928, 7607-7621, 1385, 1609-1610, 1747-1750, 1795-1797) were read in `MORNING-DECISIONS.md`.
- RR-1400 point 1 and the checker line counts I quote were read from the saved texts, not recounted.