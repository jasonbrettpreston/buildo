# McAdopt standard: adopting the approved phone report mock

**Status:** ACTIVE

> **Role: standard.** The one copy of the block every McAdopt card applies whole (Spec 137 section 7.6, trap 15; RR-1280, RR-1281). Cards name this file and never restate it. It condenses the rulings that apply (RR-1275) and replaces no handbook or rule list (the orchestrator's reading under RR-1276: the standard itself is unchanged, same handbooks, same suite).

A McAdopt card's Description carries this one line, alone on its own line, exactly:
Standard: docs/specs/02-web-admin/mcadopt-standard.md

## 1. The mock is the standard
Design and wording are fixed by the approved phone report mock, the fields by the signed field table, and done is measured against the mock (RR-1263 item 7, RR-1276). A question the mock answers is read from it, not asked. Only the engine core (engine, motion, the engine's numbers) enters the repo, once, as the one shared engine; the scene, page files, mock-only texts and trial data never do; the page is rebuilt with existing components (Spec 126 section 0b item 8, dated note 2026-12-21; RR-1248, RR-1278, RR-1281). Dated note 2026-12-22 (M-246, prior text kept; MF-150 · McFrontend queue · lane mcadoptengine, task-562; RR-1289, operator, verbatim: "yes", answering the orchestrator's question "Do the pre-built sections enter the app with the engine in card 4, with the City trial concept staying out?"): the engine core now also holds the pre-built sections code (the hybrid engine design of RR-1249 and RR-1253, ported typed into mobile/src/lib/buildSections.ts beside mobile/src/lib/buildScene.ts; the mock files are named with their sha256 in mobile/src/constants/engine-port-record.json). The City laneway trial data file and every City plan figure (RR-1251), and the mock's scene, page files, texts (every mock label and sample value) and other trial data, stay out. Dated note 2026-12-22 (M-246, prior text kept; MF-151 · McFrontend queue · lane mcadoptmotion, task-563; RR-1248, operator, verbatim: "The policy is one engine as we have done with Mock"; RR-1305, operator, verbatim: "I gotta go - I'll take your recommendation on split ruling for task-563"): the engine core now also holds the mock's motion rules and size table (MOTION and SIZE, ported typed into mobile/src/lib/buildFrame.ts, their numbers in ENGINE_MOTION and ENGINE_SIZES), and the phone loader and the web landing sample both run the one engine (loaderEngine in mobile/src/lib/buildScene.ts); the old phone engine and the web landing's engine copy are deleted.

## 2. Rules that bind a builder
1. A card that changes what the report draws proves the app against the mock on its seven switches (text size, storeys, lot, lane, phone width, phone height, state) once ADOPT.COMPARE has folded; before that its plan says so (RR-1266).
Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1344, RR-1346, RR-1347): a card whose drawing depends on the lot runs, beside its baseline, set lots (the six lots of src/tests/fixtures/report-lots/six-lots.json x text 100 and 130 x phone sizes 390 s, 360 s, 390 m, 390 l x states 0 and rm, and the data-poor states part, empty, nf at 390 s) and set triples (all twelve Storeys by Lot by Lane combinations). The viewer settings list is: storeys, lot, lane, heights s, m, l, widths 390 and 360, text 100 and 130, states 0, rm, part, empty, nf; roof and option join the list on the cards that add them. The mock's Storeys 1, 2, 3 pair to the app's 2, 2, 3 (RR-1344); the map is the storeys_map member of six-lots.json. The loader state (slow) is drawn at storeys 2 at every setting, so its mock run uses Storeys 2 (the mock rebuilds Option 8 at M:7460 only when Storeys is not 2; RR-1346 answer 5). The six lots with harness overrides over one captured page are the accepted fixture form, not six page fixtures. Ruled open until task-575: group concepts (the main picture) at every layout whose lot is c, whose lane is 1 or whose storeys is not 2, because the live scene is card 575; at Storeys 1 the mock draws one storey and the app two (RR-1344), a ruled difference. Evidence limit (GROUNDER-HARNESS-8): the host-state pages that carry no lot (state nf draws miss; off and err draw error) get no override, so their layouts are measured with the captured page only, every row of them reads "measured, no override applied (page carries none)" and none proves a lot; state slow (checking) carries a checked view, so its loader takes the override.
2. Text at 130% works as on the mock; at 200% cut text is accepted and no line is added (RR-1263 item 2, RR-1198).
3. One standard element set for every option, in the existing report schema and its generator; no second structure (RR-1260, RR-1261, RR-1262).
Dated note 2026-12-23 (M-246, prior text kept; MF-145 · McFrontend queue · lane mcchips557, task-557 C2; RR-1312, RR-1326; the plan grounder Plan-Grounder-T4 under RR-1292 and RR-1311, reversible): an option's chip category is a key of its page-table section (`category`, with its roof-form count `roof_forms`) and the closed `categories` list (id, page-text key, unlock flag) is a page-table list; neither is a 13th standard element (the element set stays exactly 12, RS-13 unchanged), and the category gate RS-16 checks both. Undo: delete the key and the list.
4. Existing components, bindings and patterns only; say what is deleted and reused (Spec 126 section 0b item 4; RR-1267).
5. The server formats every value; the UI does no maths; every field binds to a closed source (fe.05, fe.18, fe.34).
6. An empty value reads "Not yet evaluated", never 0; disclosures always show (fe.06, fe.39, RR-1198).
7. An option shows only when its switch-on card adds it to the accepted list; the laneway option (o6) has no switch-on card and stays hidden (RR-1262, RR-1270 item 4).
Dated note 2026-12-22 (M-246, prior text kept; MF-149 · McFrontend queue · lane mcadoptmanifest, task-561; carried from task-560 (MF-148), whose plan grounder wrote on the task-561 card the proposed wording for the owner of this standard, verbatim: "7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4)."; RR-1270 item 4, operator, verbatim: "1-4 yes", answering the orchestrator's list A, whose item 4 reads, verbatim: "4 laneway and six-plex hidden until each has a switch-on card"): task-560 built ready (report-page.json) as the display switch and accepted as the gate list of RS-13 and RS-15, so rule 7 above is prior text, kept, and reads against the ready list until its owner amends it: an option shows only when it is in ready, and only its switch-on card adds it to accepted.
8. 3D concept images ship and open at best fit; the City trial plan never ships (RR-1264, RR-1251).
9. The engine fits a concept to the option's max build by declared rules; the bubble shows style, fitted size and max build, never bedrooms or lot size; names come from the saved image file names (RR-1268, RR-1269, RR-1272, RR-1274).
10. Navigation is a route, tunables are data, every failure has a visible state (fe.36, fe.47, fe.54).
11. Nothing is cut; no card is split after its plan (RR-1221, RR-1238).
12. A ruling is quoted verbatim and lands as a register row with one lock or a dated note (Spec 126 section 0b item 6).

## 3. Seat questions (paste unchanged into the seat prompt)
Integration. You are given the full mock (path and sha256), its signed field table, the whole McAdopt plan with every later card, and this card. Answer as finding lines. Backward: which existing files and tests read what this card moves, adds or deletes, and is each on the Files line or named not changed with a reason? Forward: do this card's parts fit the finished report as the mock and the later cards draw it, so that no later card must rework them? Name any part shaped only for this card.
Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1357): Whole mock (RR-1357): for this card's area, read the mock's own code, list every behaviour the mock performs there, and say for each whether the plan builds it as the mock does, a named later card line owns it, or it is on no card (a finding).

Reality check. Your instruments are the report schema generator (scripts/analysis/report-schema.mjs and its outputs, the page table and its declaration) and real stored data, read only; not the parcel audit scripts. Answer as finding lines. First: for every mock field this card shows, is there a schema field, and does real stored data fill it for every option, lot type and state? Where it does not, what does the page show, and does it match the mock's state? If the card shows no field, say so. Second: do the values look plausible on screen?

## 4. Checklist A to F (RR-1242; the plan carries every item with the section that meets it and a result line)
A1 Size at registration, file by file from git, tests apart, floor added; over the limits (build about 150,000 bytes, plan about 70,000 characters), split now.
Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-0839, an operator ruling governs over drifted spec text; RR-1270 item 1, operator, verbatim: "1-4 yes", answering the orchestrator's list A, whose item 1 reads, verbatim: "1 card size up to about 350,000 for about 9 new cards rather than 250,000 for 13"; RR-1238, operator, verbatim: "seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense"): McAdopt cards are sized at registration by the adoption plan's method (expected 1.3 R + D + G + F, high 1.67 R + D + G + F, the stop the high figure rounded up), with a stop of at most about 350,000 bytes of review diff, and reviews of that size are divided into parts; the build figure of about 150,000 bytes above is prior text, kept, and is read with this note. The plan-length bound of about 70,000 characters is raised by the grounded route (--max-chars N with --ruling, Spec 137 section 7.1), not asked.
A2 Every file and reader gathered first (grep, path:line), before the planner starts.
A3 Ids claimed in the ledger and each confirmed free at the board head.
A4 Open operator choices settled before the planner starts; a grounder rules scope points first.
A5 Spec 137 section 7.6 texts land before the plan is written or after the lane launches, never between.
B1 Every not-changed reader traced by reading; a folder line only where one reason holds for all.
B2 Generators: run order, flags from each header, every file written; an off-list write is restored and named.
B3 Files line: plain paths, generated outputs, the system map for a new spec path; not the queue file.
B4 An id row, its test and red evidence in one commit; the id left out of the message.
B5 Size by group with the registration figures and the stop; no split after this.
B6 Database steps scheduled: test-stack rehearsal; the dev apply is the operator's typed GO.
B7 Known traps and the failure-path block in the tool's form.
B8 No cite of the queue file or a card file in the plan or the grounder's brief.
B9 Every prereg rule id read RULED, not OWED, in Spec 135; an OWED id is named in words.
B10 A migration brings the step report refresh (paths on the Files line and in the size) and the DB job constants.
B11 The mock comparison priced in the plan (RR-1402): the jobs of each set counted from the tool, the hours stated, one full run planned; the test rewrites and any long table line a spec note rewrites are in the size.
B12 The mock differences this card will leave are listed in the plan, each with its owner card (RR-1409); any that needs the operator's word is asked at the plan review, never at the close.
B13 Each acceptance line is written for what this card builds; a comparison row another card owns is named with that card, and no line asks for every row green while such rows exist (RR-1409).
B14 Before the planner, the rulings file is searched by the card's subject words and titles, not only by card id (RR-1406).
C1 The real lens prompt measured before the first run; the bound set once.
C2 plan-readers, then the plan-prep review dry run, before the real run. Ruling quotes sit under ## RR-NNNN ( headings.
C3 Seats asked as in section 3; the integration seat is asked for all files and tests that read what the plan moves.
C4 The grounder rules every finding before any fold; its brief carries the cite rules in full.
C5 One planner fold, replacing text; plan length before and after.
C6 A plan edit wipes the review block: run the post step again.
D1 Queue row committed before the grounder's final re-issue and fold check.
D2 Any card note before the fold check, never after.
D3 Fold check and re-issue; save by dry run then save; plan-prep commit dry run then real.
D4 Name scan of the brief text with the read-only scan function.
D5 Launch dry run, launch, one Agent call with the BRIEF-FILE line; one Task trailer per card touched.
E1 The lane copies this checklist into NEXT.md and ticks it in order; a wide related test run at the first edit.
E2 Off-list path, size over the stop or a contradiction: a grounder rules; the lane goes on; not asked of the operator.
E2a A narrow mock comparison straight after each part that draws (RR-1402): the baseline set or one or two options with --options and --states, minutes not hours; its faults are fixed before the next part and before any test is rewritten around the part.
E2b The full comparison sets run once, on the finished code, as the proof (RR-1402); a set is run again only when a fix changed what that set measures, and the lane names which.
E2c The scanners and the lint the station runs are run on their own before the station run (RR-1408: a station run lost to two missing comments).
E3 Station before the output review; the reviewer file committed before any fix.
E4 Reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number.
E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line.
E6 After the push line, no board write until he has pushed.
F1 Counts from the file; nothing called done without its result line; unverified marked.

## 5. Fixed acceptance lines (every McAdopt card; each answered met with its evidence, or not applicable with a reason)
A card carries the ids M1 to M7, each with its answer; it does not copy the text of an M line.
M1. The plan answers trap 15 and applies this file whole.
M2. Where the card changes what the report draws, once ADOPT.COMPARE (card 1) has folded: its switch subset's evidence is generated, current to the page-table sha and green; each failed pair is fixed or ruled (RR-1266).
M3. report-schema.mjs --check is green; once ADOPT.GEN-1 has landed gate RS-13, strict (RS-13) for every option the card touches (RR-1262).
Dated note 2026-12-22 (M-246, prior text kept; MF-149 · McFrontend queue · lane mcadoptmanifest, task-561; RR-1276, operator, verbatim: "I agree with this no matter what the outcome of the review of similar cards - there is much less mabiguity to review"): M3: report-schema.mjs --check is green; once ADOPT.GEN-2 has landed, RS-14 holds for the 12 standard elements' bindings (every binding has a row of its kind in scripts/surfaces/_schema/report-mock-manifest.json that is not mock_only, and the manifest pins the key extract of the signed field table).
M4. Every shown field traces to the signed field table or a page-text key; no literal text or number in a binding (fe.05, fe.34).
M5. The card reports lines added and removed in mobile/src, src/lib and src/components, and what it deleted and reused (RR-1267).
M6. Both seat answers are on record as finding lines and ruled.
M7. No mock page file, mock-only text or trial data is in the diff (Spec 126 section 0b item 8). Field keys in the manifest and engine parity frames are engine or schema data, not mock-only text; mock labels and sample values are.
Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1357 decision 2): M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
