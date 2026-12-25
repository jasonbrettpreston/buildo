### reality-check#1 MED: The card says 29 are archived, but its own rule and its own default leave 27, and the two cards it hesitates over are owners of open work
Evidence:
src/lib/parcels/report-compute.ts:146 "const out = materializeRows([request], { config, lookups });"
The card is inconsistent about the number.
- The title, the description, AC#6, step 7 and P:249 lead with 29.
- AC#5 (P:55) says a card that "an operator ruling in the rulings file keeps or places in an increment, is left and named".
- Open choice 2 (P:346) defaults to leaving task-379 and task-409 out.
- The rulings file keeps both. At the entry on :1385 it reads "task-379 kept, cut scope", and :1372 says "cut scope stands". At :1609-1610 the operator approved "Task 409, storey heights, is in Increment 1·B. Recommended yes." with "approved".
- By AC#5, both must be left. The plan should not say "the grounder rules" (P:240s).
The owners are live. The plan names task-379 as owner of the report-compute parity lock in the task-377 note (P:193). That gap is real at the line above, which passes two of four context keys and has no run_at or descriptor. The task-396 card (OPERATOR) says "8 storey-height CONFLICTs by task-409, unbuilt". Archiving either would leave a note on a live card pointing at an archived read-only card.
Change the plan to: make the default 27 everywhere (title, description, AC#6, steps 2, 7 and 9, the operator list). Keep 379 and 409 out by AC#5, and quote the :1385 and :1610 rulings for each. Give 561 cards and READY 81 as the expected figures, with 29 as the undo. Add a check to the recompute step. Any card the new notes name as the owner of an open item (379 by the task-377 note) is left unarchived.

### reality-check#2 MED: task-405 is archived with no word that RR-1403 now does the work it was ordered to do
Evidence:
scripts/hooks/check-lane-close.mjs:451 "a separate agent must ground"
Task-405 (FOLD.RETRO, LATER, dead) is the operator-ordered McFix Z card. The rulings file has "Add this as Mcfix Z tasks" and, at :1462, "task-405 becomes grounder files for all, no per-task ruling asked". At :1502 the orchestrator says the grounder files "(task-405) start now". Its scope is a separate grounder and a GROUNDER.md for the folded tasks 374, 375, 376, 378, 384, 389, 366, 354, 372, 373 and 90.
- RR-1403 is the same subject, but its output is three checker texts. They are not GROUNDER.md files, and the grounder gate quoted above refuses a lane as its own grounder.
- Nine cards name task-405: 372, 373, 374, 375, 376, 378, 384, 389 and 380.
- The plan says "No note on the 29" (P:244), so nothing on the board would say that 405's scope was taken over or by what.
- Checker A uses task-405 only as the name of a scratch retro run.
Change the plan to: either leave 405 out, or record in the RR-1405 decision text and in task-588's final summary that RR-1403 and the three checkers take over 405's scope. Quote :1462 and say which of the 405 deliverables (GROUNDER.md per task, check-fold report) are not made. If the card is archived, say that the "grounder file" part is not made.

### reality-check#3 MED: The same 2026-11-20 approval is applied to task-377 and 371 but not to 385 and 404, and the default text says the word is still owed
Evidence:
docs/specs/00-architecture/137_mcqueue.md:84 "Closed by an operator ruling. The ruling is quoted."
The operator's "approved" (:1610) covers "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded". Task-371, 397 and 400 read DROPPED. Task-385 and task-404 read LATER today (the card tool confirms).
- Operator list item 6 (P:317) says "restore and drop on his word". He has already given it.
- The plan archives 385 with status LATER. The archive record then shows a LATER card the operator closed.
- Task-404 is left out only because it is named in a spec.
- The plan gives no reason for treating the approval differently for 377 (set DROPPED now).
The rulings file adds: at :1385 task-385 was added to Increment 1·B. The later approval (:1610) overtakes that. Archiving it does not contradict a ruling. The plan should quote it so the grounder does not guess.
Change the plan to: quote :1385 and :1610 for 385. Set 385 to DROPPED with a ruling line, as for 377, before it is archived. Or say why it is archived as LATER. Remove "restore and drop on his word" from item 6. List 404 as approved-dropped, still LATER, and held back only because a spec names it.

### reality-check#4 MED: decision-126 is not a record of the task-377 approval, whatever the card says
Evidence:
docs/specs/00-architecture/137_mcqueue.md:68 "appears on FROZEN and DROPPED rows and quotes the operator's words"
The plan (P:87, P:226) writes "The repo record of the same approval is decision-126 (RR-0341)" and puts it in the ruling line on task-377. I read decision-126 with ls and a grep.
- It exists and carries "approved" and the cite at MORNING-DECISIONS.md:1610.
- Its title is "Loading screen gives up after 60 seconds". Its Context is "Approved as put to him: the loading screen gives up after 60 seconds, amending RR-0176". It names only task-267.
- It does not contain the put-to text "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded".
So the ruling line "(operator, 2026-11-20, to 'Record 385 ... Recommended yes.'; decision-126, RR-0341)" is true for the word and the cite. It overstates what decision-126 says. The task-377 card already says the tool holds one record per quote and cite.
Change the plan to: write "decision-126 (RR-0341) carries the same quote and cite for another item of the same approval (the loading screen, task-267); the put-to text for this card is the rulings file entry at :1608-1610". The put-to text stays quoted from the rulings file. Do not enter a second decision (the tool refuses a duplicate quote and cite).

### reality-check#5 MED: task-377 will read DROPPED but its Recommendation line says to leave it at OPERATOR
Evidence:
scripts/hooks/check-lane-close.mjs:1301 "if (!finished.has(status)) continue;"
P:133 says the Grounded: and Recommendation: lines "stay true" on all 14 OPERATOR cards. For task-377 they will not. The card now carries:
- Grounded: "refusing leg: leg 3 ... carries dead (RR-0488...), label unchanged".
- Recommendation: "leave at OPERATOR until task-583 operator point 1 is ruled".
After -s DROPPED and the -d rewrite (P:226), a reader of the card sees DROPPED beside "leave at OPERATOR". The planned note only calls the lines "prior text". The same applies to the 2026-11-20 note "No status is moved by hand" and the 2026-12-24 note "its status move is owed through the close path".
Change the plan to: in the same -d rewrite for task-377, replace the Recommendation line with a line that says the card is closed DROPPED by the 2026-11-20 ruling and the old Recommendation is prior text in the 2026-12-24 note. The git-diff proof then expects one changed Recommendation line. Fix P:133 to read "13 cards; task-377 excepted".

### reality-check#6 MED: "task-90 points never ruled" overstates the second point, because the operator did answer it
Evidence:
docs/specs/01-pipeline/69a_mcbylaw_register.md:697 "A-ST5b (open point 4): until ruled this is OPEN"
The card description (P:15s) says "(3) and (4) Two storage policy points were never ruled (task-90)". The plan's task-90 note says A-ST5b "is unruled" and puts it on the operator list.
- Checker B reads the operator's answer at MORNING-DECISIONS.md:719: "4. whatever is prudent".
- The same entry's orchestrator reading is "no special case for testers (A-ST5b not adopted)".
- That is an orchestrator decision, not a ruling. The register still says OPEN.
The A-ST3 ceiling clause is unruled. The checker found no operator number, and Spec 69a:700 says "the ceiling clause waits".
- Checker B's cite "69a:698" for the ceiling wording lands on :698 for the ST-5 note. The words "ceiling clause waits" are at :700.
- The checker also reports "Task-273 (L.5a measure) is LATER". The plan drops that.
Change the plan to: write A-ST5b as "the operator answered 'whatever is prudent' (MD:719); the orchestrator's reading was not adopted; the register still reads OPEN, so a ruling or an explicit acceptance is owed". Write A-ST3 as "unruled". Change the card description from "never ruled" to "unruled in the register". Carry "task-273 is LATER" and the cite fix.

### reality-check#7 MED: The notes would say SOUND without saying how little of each lane's review was ruled finding by finding
Evidence:
scripts/hooks/check-lane-close.mjs:443 "export function grounderErrors({ g, label = 'GROUNDER.md', lensFiles, findings, laneName"
RR-1403's own reading says each checker "rules that card's own review findings where they exist". The checkers say they could not:
- A: 178 (task-366), 162 (task-376) and 70 (task-383) findings not ruled one by one.
- B: about 200 lens lines on task-389 ruled by class, 121 on task-373, about 190 on task-411.
- C: findings on 378, 395, 374 and 384 ruled "by class and the named ones only". The 384 folders hold 229 and 359 untriaged lines.
Per-card text in the plan:
- Carried: 366 (178 never ruled), 376 (162), 395 ("325 findings by class"), 411 ("about 190 lines ruled by class"), 383 (222 tests).
- Not carried: 389, 373, 374, 378 and 384. Each reads "SOUND WITH OPEN ITEMS" with no scope limit.
The plan's own AC#2 asks for "what the checker could not settle", so a note without it is less than the checker said.
Folder counts to copy, not the checker's method note. I counted the finding lines in the lane folders: BL-FIXTUNE 125 (task-378), BL-CFGBOUNDS 325 (task-395), BL-FIXFOOT 129 (task-374). Checker C's method note says 325, 129 and 162 for 378, 395 and 374. Its per-card sections have 395=325 and 374=129. The plan has 325 under 395, which is right.
Change the plan to: add to the note form a fixed clause "Ruled by class, not one by one: <count and class>" for every card whose checker said so. The counts come from the lane FINDINGS file, not the checker's method note. Add this to AC#2.

### reality-check#8 MED: Other things in the checker texts that the per-card content drops or softens
Evidence:
scripts/lib/units.js:32 "const SQM_TO_SQFT = 10.7639;"
Differences between the plan (P:145-211) and the checkers, in order:
- task-377 (B): the checker says the approval "covers the pasted text as a whole", and task-397 was named among the dropped but kept by a later ruling. The orchestrator reading under :1610 says no status of 397 is moved until he answers. The plan quotes the approval but not that caveat. Quote it, so "approved" is not read as an item-by-item ruling.
- task-372 (C): "Other typed 10.7639 copies today: ... buildAnimation.ts:61, scripts/lib/units.js:32 and write.js:312 ... Not ruled further". The plan lists only CoaClassificationPanel.tsx:280. Add the other copies as not settled. Line :32 is a constant that scripts use (scripts, not UI).
- task-374 (C): the HIGH finding "min-h-11 is 2.75rem not 44px" is a design note, plus the process HIGHs rejected as plan-round points. These are not carried. 374's by-class scope is also missing (finding 7).
- task-384 (C): "Per RR-1270 item 2 the card is to be marked BUILT; the status was never changed (the close check refused)." The task-384 note should say so. The 372 note already does.
- task-389 (B) and task-411 (B): the process findings confirmed as history are not carried. For 389: red never proven, commit 669de1246 skipped the related run, stale compliance outputs. For 411: no grounder, red proven only by a refused commit, phone tests unrun.
- task-366 (A): AC2 "whether the brief text names every list is covered by backlog-lane.logic.test.ts; not run" is dropped.
- task-354 (A): "sits at OPERATOR only because of close-check leg 3" is dropped. The plan keeps the not-settled min-h literal.
- task-376 (A): the plan heading says "all LOW", but defect 4 is a record gap and AC3 is not met. That is the checker's own heading, so it is fine, but the note should say so.
- task-383 (A): "double tap on the semi answer ... REJECTED ... Not exercised by me" is dropped. This is minor.
- Severity: no MED was lowered to LOW. The four MED items are correct (UNRESEARCHED shared by 378 and 395, the pin holes of 384, and the two task-90 points).
Change the plan to: add each of the above to its card's note, or state in OLDCARDS.md that it was left out and why.

### reality-check#9 MED: task-545 is only a stopgap owner for the UNRESEARCHED fix, and the plan says more than it shows
Evidence:
scripts/surfaces/emit-mobile-surfaces.mjs:69 "if (typeof v !== 'number' || v < (ENTRY_FROM[k] ?? 0)) continue;"
I read task-545 with the card tool.
- Status LATER, milestone m-3 (Increment 1·D), no review folder, labels LANE-PHONE, McApp, McFrontend. It is not planned or grounded: its own text says "The plan is made and reviewed before any lane".
- Its subject is "the phone's non-report pages match their approved mocks" (splash, lookup bottom lines, loading animation, Tracked Lots, Account layout). Its acceptance lines #1 to #14 are about screenshots and mock values. None is about the surface schema, the emitter or the validator.
- Its Files line does not list the emitter, the schema or surface-conformance.logic.test.ts. It names emit-mobile-surfaces.mjs only in a parenthetical, "written by". That is how it "holds the outputs the emitter writes" (P:214).
- The claim "the only live LATER or WAITS card whose line touches this path" holds only if dead-labelled cards are ignored. Task-390 (WAITS, dead) lists the emitter, surface-validate.mjs and the conformance test. Task-578 (RUNNING) and mcnav578 change the emitter (trap 4, P:104).
- The plan says the fix "owes" task-378 and task-395. Task-395 (OPERATOR, dead) is where the line was first written ("refuse UNRESEARCHED with a planted-defect test"). Neither it nor 378 can take an acceptance line while dead.
- I found no live LATER or WAITS card that names Spec 128, page settings or pageSettingBounds. The grep returned none.
So 545 is the least-bad existing card (RR-1018 wants an existing card). But the fix will sit unowned until a McApp planner picks up a mock-matching card.
Change the plan to: keep 545 if the grounder agrees, but write in the line and the final summary that its subject is a mock-matching card, the planner must add schema, emitter and test paths, and the fix may wait a long time. Also say that task-578 and mcnav578 touch the emitter. Add the "if mcnav578 already refuses the word" check at the lane head, and re-read the schema, the emitter and the validator test at the lane head before writing the line, since mcnav578 changes them.

### reality-check#10 LOW: The renderer pin holes sit on task-285, a Low-priority card in the Launch gate, and the plan only confirms the note
Evidence:
src/tests/surfaces/surface-conformance.logic.test.ts:1119 "for (const k of ['C-2b', 'C-8'] as const) if (got[k] !== want[k])"
I read task-285 with the card tool. Its note of 2026-12-22 does carry what the plan says: "its three owed shrink-only pin holes (task-384 card, the owed lines near :100) are owed by this card". A correction note of the same date says "the owed line above stands".
- The card is WAITS, due 2026-11-19, priority Low, milestone m-13 (Launch gate [L]). It is the MB-44 F report card (about the Phase 3 report), not a test-pin card.
- Checker C's claim holds in code: the pin compares counts only, and isDisplayText (:1100) only sees lines matching JSX text or a string child. A ternary or a template literal passes.
The hole is real, MED, and sits in a late milestone. The plan says only "confirmed".
Change the plan to: in the 384 note and the operator list say the owner is task-285 (WAITS, m-13, Low), that the hole has no date, and that this is the default under RR-1018. Name it in the final summary as long-lived.

### reality-check#11 LOW: The cite-drift list in the plan is incomplete
Evidence:
src/tests/surfaces/surface-conformance.logic.test.ts:1111 "export const reportRendererProblems = (texts: Record<string, string>"
The plan says one drift is known (sliceConfig.ts:15 read and :16 throw, P:141). I read the cited lines today and found more.
- surface-conformance: the pin function is at :1111-1122, not ":1105-1117". isDisplayText is at :1100 (right). The count compare is at :1119.
- useParcelPageHooks.ts: the signature useSettledRedirect(target: string | null, isFetching: boolean) is at :16 (cited :15). The latch is :21 and router.replace is :22 (cited :20-21). The first-value debounce is the useState(value) at :35 (cited :34, which is the function line).
- fix-tune.logic.test.ts is at src/tests/fix-tune.logic.test.ts, not under mobile/.
- Spec 69a: the cited :698 holds the ST-3 amendment and the words "ceiling clause waits" are at :700.
The plan's lane-head re-read would catch these, but the plan's stated drift count is one.
Change the plan to: state that cites are re-read at the lane head and every moved line is written with the word drift. List these five as known. Write the 384 pin cite as :1111-1122.

### reality-check#12 LOW: Condition 3 ("named nowhere") leaves out docs/reports, and the card does not say so
Evidence:
scripts/analysis/backlog-lib.mjs:77 "for (const [sub, draft] of [['tasks', false], ['drafts', true]]) {"
The card says the 29 are named by no "test, tool, hook, spec, queue row, decision or live card" (P:25s). The reader check (SEAT-ARCHIVE.txt, section C) says all 29 are still named in docs/reports: 2 to 84 hits each, with one file listing every one as "removable". "If you count docs/reports as naming, the safe list is empty. I count it as history because nothing reads it by card existence."
- My own grep over src, scripts, .husky, docs/specs, .cursor, backlog/decisions, backlog/docs, backlog/drafts, backlog/milestones, mobile and web found 0 hits for all 29 ids. So the condition is true as the reader check states it.
- The only shared reader of card files reads backlog/tasks and backlog/drafts, never backlog/archive (readItems, the line above, then :77).
- Naming by dead-labelled cards: 405 by nine cards, 409 by task-396, 403 by 396 and 406, 400 by 375, 379 by 445. The reader check counts dead cards as not live.
Change the plan to: write the condition with the docs/reports exclusion and the dead-card exclusion in words. Name the dead OPERATOR cards that name an archived id (375, 396, 406) in RECOMPUTE.md. They stay on the operator's list while pointing at archived cards.

### reality-check#13 LOW: Parts of the task-496 Grounded: line are the orchestrator's record, and the card's own successor shows the 2026-12-07 pass is stale
Evidence:
scripts/hooks/check-lane-close.mjs:841 "holds a TASK file naming exactly"
Every checkable clause is true (see Verified true). Two refinements.
- "the four held McBylaws rows applied unchanged after the retirement (RR-1404)" is the orchestrator's "Done after:" text in RR-1404. The operator's own words are only "2. done.". I could not check the patch or the queue blob ids (not allowed to cite a queue file). Write it as "per the orchestrator's record".
- Task-571 says why it exists: "every stored option figure on dev ... was written by one pass on 2026-12-07 (job MB119-GO2, task-496) and carries the catalogue and switchboard fingerprints of that day". The Grounded: line gives the PASS without saying the figures were later recomputed. It does name "successor task-571 BUILT", which is true. Say "its figures were superseded by the recompute of task-571".
- Also check-lane-close.mjs:841 leg 3 is true: no lane report folder names task-496. A review folder docs/reports/reviews/task-496 does exist with 14 files. Say "lane report folder" exactly, as the card does.
Change the plan to: add "per the orchestrator's record" and the supersession clause to the Grounded: line.

### reality-check#14 LOW: Trap 3 forbids tokens that the note form and the per-card text contain
Evidence:
scripts/hooks/check-lane-close.mjs:1143 "export function planIdErrors({ id, lane, claims, ownerOf, migrations = [], home }) {"
Trap 3 (P:103) says no "M-, LC-, R-XX, INV- or BOOT- token and no FE id in any commit message or card note". The note form (P:136) starts "Dated note D (M-246, prior text kept; ...". The 376 content names "FE-31" (P:157), and others name MB-75, MB-76 and MF-57 against MF-14. I found no hook line that enforces the trap on card notes; the nearest is the ids-ledger refusal of claimed ids (planIdErrors). So the trap and the note form disagree, and I could not tell which hook, if any, refuses.
Change the plan to: limit trap 3 to commit messages, or change the note form and the per-card text to words. Say which, since the lane writes both.

### reality-check#15 NIT: Counts of Files-line cards disagree (17 vs 18) and one stated figure needs a unit
Evidence:
scripts/hooks/check-lane-close.mjs:190 "expected: covered.filter((p) => !matchesAny(exempt, p) && !isOwnTaskFile(num, p)),"
The Files line holds 17 card paths: the 15 old cards plus task-496 and task-545 (I counted them). P:284 says "the 18 Files-line cards". The size section says 17, which is right, because the card's own file is excluded at the line above. The 119,465 bytes is the size of the 29 files (I summed it: 119,465 exactly). The card never says what it measures, which the plan should add.
Size check: the 15 per-card texts (P:145-211) are about 8,600 characters. The note frame (P:136) is 588 characters each, so about 8,800 over 15. The last four lines of the 17 card files, which a diff shows as context, add about 21,000. That gives about 40,000 to 45,000 for Part 1 plus the task-377, 496 and 545 edits. The plan says about 55,000 with a stop of 100,000. The estimate is safe and slightly high. The task-496 description is 1,885 characters, so its -d rewrite is small.
Change the plan to: write 17 on P:284, and add "(bytes of the 29 files, 119,465)" where the figure is used.

reality-check: 15 findings

Verified true
- The board and figures. `backlog-next.mjs --today 2026-12-24` prints READY 86, OVERDUE 195, DUE 0, OPERATOR 30. There are 588 files in backlog/tasks and the archive is empty.
  - Expected after, with 29 moved: 559 cards, READY 79 after task-588 is RUNNING (379, 385, 403, 405, 409 and 428 are the READY ones among the 29; 413, 415, 417 and 426 are in no list), OVERDUE 195.
  - With 27 moved: 561 cards, READY 81.
  - OPERATOR 30 is right: task-496 joins and task-377 leaves. Task-588 itself is not in the OPERATOR list.
  - The 29 files total 119,465 bytes.
  - HEAD moved from c9fc7acab to 124bc7216 while I worked (the board job). The figures were taken at the earlier head.
- The UNRESEARCHED gap (checker C's shared defect), each by path:line.
  - The schema allows it: surface.schema.json:2605 debounce_ms, :2631 continue_wait_ms and :2673 lookup_stale_ms, each with an anyOf that has a const UNRESEARCHED branch.
  - The validator test blesses it: surface-conformance.logic.test.ts:1275 "u.config.lookup_stale_ms = 'UNRESEARCHED' ... expect(v(u)).toBe('')".
  - The emitter skips non-numbers: emit-mobile-surfaces.mjs:69.
  - The phone throws at module scope: sliceConfig.ts:16. It is called at module scope by useParcelLookup.ts:63-66, semiQuestion.ts:18 and SearchBinding.tsx:36-41.
  - No generated slice under mobile/src/generated/surfaces carries it: the grep over those nine files found 0 hits. The only mobile descriptor with UNRESEARCHED for debounce_ms and min_query_len is overlay_search_permits_sheet.descriptor.json:341-342, and it has no generated slice.
- Pin holes of task-384: the isDisplayText regex at :1100 and the count-only compare at :1119 of surface-conformance.logic.test.ts. The text-in-a-ternary or template-literal hole follows from the regex. Task-285 carries a dated note of 2026-12-22 owing the three holes, with a correction note that says "the owed line above stands" (read with the card tool).
- CoaClassificationPanel.tsx:280 "Math.round(modeled_gfa_sqm * 10.764)". D1 of task-372 is fixed in project.ts:618-621 (recordMoved moves "evaluator" and "settings") and :639 applies it. D2: format.ts:11. D9: project.ts:167.
- Stale under-the-input prose of task-389 is at site-footer.logic.test.ts:78, search-parity.golden.test.ts:51, :81, :118 and parcelSearch.ts:324. Lines :122 and :124 assert "after the input", not "last". SearchBinding.tsx:266 `legal(),` is the last child, and parcelScreens.golden.test.ts:386 locks it.
- Task-376 defects, as far as I could re-read them:
  - Defect 1: Spec 100:136 "This is the operator's words above (task-334)".
  - Defect 2: the lookup descriptor :6 lists not_evaluated and not_produced, while route.ts:124-129 sets those only when parcelRef !== null.
  - Defect 5: spec-notes-1b.logic.test.ts exists.
- Other checker cites I re-read and found at the line given: check-lane-close.mjs:60, :1289, :1298, :1317, :1327, :1347, :1351; rule-lists.mjs:384, :407, :412, :619; lookup-flow.ts:38; lot-size/route.ts:61 before :74; ReportPage.tsx:679; footerNode.ts:7; buildAnimation.ts:61; useParcelLookup.ts:362 and :368; semiQuestion.ts:28; parcelScreens.golden.test.ts:127, :393; reportScreens.golden.test.ts:33.
- Task-377 and the approval.
  - The rulings file entry at :1608 is headed "Operator APPROVES four items from the audit of the remaining fix tasks". The put-to text is :1609, exactly "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes." The operator's word at :1610 is exactly: Operator, verbatim: "approved". The plan quotes both correctly.
  - Spec 137 has no superseded word (a grep of 137_mcqueue.md found none). The word list at :84 is DROPPED "Closed by an operator ruling. The ruling is quoted.", and :85 MERGED is "same task as another row". MERGED is in finished_statuses (rule-lists.json:31) and DROPPED is skipped at check-lane-close.mjs:1301. DROPPED is the right word, as it was for task-371.
  - Task-377 is OPERATOR, assignee @lane-BL-VERIFYC, label dead, type build. Checker B's C1 claim holds at report-compute.ts:146.
  - decision-126 exists, id decision-126 (RR-0341, date 2026-11-20, "approved", cite MORNING-DECISIONS.md:1610). See finding 4 for what it does not say.
- Task-496.
  - The worktree is gone: git worktree list has no mcdb496, and ~/Buildo-wt-mcdb496 does not exist.
  - Branch wf2/mcdb496 exists. Commit 8594b9d84 exists ("docs(08_agents): task-496 stage 1 build note and the review context (records only)", 2 files). It is not an ancestor of the board head and is contained only by wf2/mcdb496.
  - Job MB119-GO2 PASS is at ~/Buildo-scratch/dbjobs/MB119-GO2/dev/PASS.txt: "PASS MB119GO2 dev 2026-12-07 12:31:54", rowcheck PASS, census PASS. c2-mig340.out and c2-mig340-dry.out exist.
  - Task-571 is BUILT and its "Why" names job MB119-GO2 and task-496.
  - Task-496 is RUNNING, assignee @lane-mcdb496, and has no Grounded: line. It is 58,089 bytes. No lane report folder holds a TASK file naming it (check-lane-close.mjs:841).
  - OPERATOR is a true word: not finished, so the close check skips it (:1301).
- Archive conditions (finding 12): my grep found 0 outside hits for all 29 ids. The tsv has exactly 29 SAFE rows (14 MERGED, 5 DROPPED, 10 LATER) and the 29 ids match the card's list. Status and label today: 379, 385, 403, 405, 409, 413, 415, 417, 426 and 428 are LATER and dead; 400, 398, 408 and 416 are DROPPED and dead (all checked with the card tool); the 14 MERGED ones are by the tsv.
  - Fully checked (status, label, no live dependent, named nowhere) for the 11 I spot-checked: 379, 385, 400, 403, 405, 409, 413, 426, 428, 398, 10. Only dead-labelled cards name any of them.
  - Task-400 (DROPPED, dead) is consistent with the ruling at :1609 ("dropped") and :1921 ("withdrawn").
  - The ruling for 385 is overtaken (finding 3).
  - No archive ruling conflict exists beyond 379 and 409 (finding 1) and the 405 note (finding 2). Nothing in the 29 is a live-increment card except these, and none is named by a launch list (the card-title grep over specs, queues and backlog/docs returned nothing).
- The archive mechanics hold:
  - check-lane-close.mjs:831 exempts backlog/ paths from the outside-Files refusal.
  - coverageOf (:184-191) makes the uncovered backlog paths optional.
  - S9 at :1304-1306 treats an archive move as no move.
  - The only reader of card files, readItems, reads tasks and drafts and not the archive.
- The sources the plan cites exist: the three checker texts, SEAT-ARCHIVE.txt, dead-225-table.tsv, the rulings RR-1403, RR-1404 and RR-1405, and the plan's own quotes of them (the RR-1403 quote is a clipped fragment of "1. need to review ...", which is fine).
- No acceptance line asks for less than RR-1405 (archive after a reader check, nothing deleted). AC#2 asks for less than RR-1403's reading only on the by-class scope (finding 7).

UNVERIFIED
- Whether the phone tests, Mobile CI run 46457949621, any golden or any `--check` script pass today. The checkers and I ran nothing.
- Checker A's reading of Spec 135 FE-31 as mis-attributing orchestrator text (defect 3). I confirmed the line exists but not the attribution.
- The 15 cites I did not re-read: reportScreens.golden.test.ts:354 against the current helper message (checker A left it open), the retro files under ~/Buildo-scratch/lanes-20261119, and the RETRO-376 DEFECTS count.
- Whether the "four held McBylaws rows" patch applied unchanged (the queue file and the patch are not citable here).
- Which hook, if any, enforces trap 3 on card notes (finding 14), and whether `backlog task edit -d` preserves every other line of task-496 and task-377 (the plan has a restore step for this).
- The real size of the review diff. The plan's 55,000 is an estimate. I did not run `--review-diff` (the lane does not exist yet), and my 40,000-45,000 is arithmetic.
- Whether task-545's later plan (it has none) will accept the schema and emitter paths. Whether mcnav578 already changes the validator test line at :1275 or the emitter line at :69. I did not enter that worktree.
- The operator's intent on task-385 and task-404 beyond the words at :1609-1610.