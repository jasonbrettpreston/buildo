# Review context for task-558 (no plan id) written 2026-12-22 by backlog-brief.mjs (round 2)

## Task
task-558 McAdopt standard: the one adoption file, Known trap 15 and the mock rule notes, landed before any adoption card (card zero; RR-1278, RR-1280, RR-1281)
status: RUNNING · milestone: m-3 · assignee: @lane-mcadoptstd · labels: LANE-REPORT, McFrontend

## Description
Card zero of the phone report adoption (McAdopt). It puts into the repo what the operator ruled on 2026-12-21, so that no adoption card is registered the old way (RR-1280, operator, verbatim: "This is my concern - needs to be apart of the task plan or something added now - with the pre-checklist etc and all the planning"; RR-1281, operator, verbatim: "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it").

What it lands, text only, no code beyond one test re-pin:
1. One new file, docs/specs/02-web-admin/mcadopt-standard.md, the single copy of the adoption block: the approved phone report mock as the standard (RR-1263 item 7, RR-1266, RR-1276); the rules that bind a builder, each with its source; the integration seat's backward and forward questions and the reality-check seat's schema and data question with their instruments, written to be pasted into a seat prompt unchanged (RR-1277, RR-1279); the checklist A to F (RR-1242); the fixed acceptance lines every McAdopt card carries.
2. Known trap 15 in Spec 137 section 7.6, naming that file, so the plan review refuses any plan that does not answer it (RR-1281). The list is then full at 15.
3. A dated note on Spec 126 section 0b item 8 (the same line) and on the FE-48 register row: the approved phone report mock is the standard for the report; its engine core only (engine, motion and the engine's numbers) enters the repo once as the one shared engine; its scene, page files, mock-only texts and trial data are never copied; the rule holds for every other mock, brief and export (RR-1278, operator, verbatim: "I agree if the grounder agrees"; the grounder agreed with that change; RR-1281).
4. The regenerated copies (the surface handbook, the system map) and the re-pin of the test that counts the traps.

Not a tool change: no hook, gate or brief tool is edited (RR-1281: no tooling card). Not on the light path: spec files are not on the light list. Land it while no other card's plan is between review and launch.

Sized at registration (RR-1238): expected about 59,000 bytes, stop 80,000. Ids claimed in the ledger: MF-146, round 287. No migration, no register row.

Files: backlog/tasks/task-558 - McAdopt-standard-the-one-adoption-file-Known-trap-15-and-the-mock-rule-notes-landed-before-any-adoption-card-card-zero-RR-1278-RR-1280-RR-1281.md, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/00-architecture/137_mcqueue.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/00-architecture/00_system_map.md, src/tests/backlog/rule-lists.logic.test.ts

## Acceptance criteria
- #1 The file docs/specs/02-web-admin/mcadopt-standard.md exists at one path, with no second copy of its text anywhere in the repo outside this card own plan records (its card file and docs/reports/reviews/task-558), and holds the five parts: the mock as the standard, the builder rules with sources, the two seat questions with instruments, the checklist A to F, the fixed acceptance lines.
- #2 Spec 137 section 7.6 holds trap 15 naming that file, under 320 characters with a path and line source; the test that counts the traps is re-pinned to 15 and proven red before the edit.
- #3 Spec 126 line 79 and the FE-48 register row carry the dated note of 2026-12-21 on the same line, with no line moved; the surface handbook and the system map are regenerated and their drift locks pass.
- #4 Every reader of what this card changes is listed in the plan with its path and line and is either on the Files line or named not changed with a reason.
- #5 The plan carries the checklist A to F, every item, with the plan section that meets each and a result line for each (RR-1242).

## Implementation Plan
PLAN-558-v3 · task-558 · McAdopt standard (card zero) · McFrontend · lane mcadoptstd · board wf2/board at 41089b6bf (every cite below was re-read at this head)

Six fixes to revision 8. Each is checked in the sections below.
1. The new file needs a role banner. Without one, `spec-split-check.mjs --check` fails, and src/tests/spec-split.infra.test.ts runs that check on the real tree. The rule is arm (vii) at scripts/analysis/spec-split-check.mjs:529-552, and it walks every .md under docs/specs at :499-514.
2. The Status line must hold one word. The system map takes the whole rest of the line as the status (scripts/generate-system-map.mjs:55-58). Also keep backticks off src/ paths in the file, because the fallback scan at :86-93 would pick them up.
3. Files-line entries cannot carry "(NEW)". filesEntries splits on commas and uses each piece as a literal path (scripts/analysis/rule-lists.mjs:406-409). The card file goes on the line, as the last closed card did.
4. "round-287" cannot go on the Ids line. idsClaimed reads only MF, FE, MB and "migration N" (rule-lists.mjs:221-227).
5. A "15: …" line in this plan would be refused, because the board holds 14 traps at review time (rule-lists.mjs:240-241). Trap 15 is therefore answered in plain text, not in the n: form.
6. surface-rule-map.json comes off the Files line. The register-row entries carry no note count (scripts/surfaces/_schema/surface-rule-map.json:846-856). `--check` is clean at the head. Leaving it off means no McFrontend surface path is staged, so no prereg or panel record is needed (section 7).

Also corrected: plan-protocol.md is in 00-architecture, not 02-web-admin. No unnumbered file exists in 02-web-admin today.

0. HEAD, IDS, PATH
- Board head 41089b6bf. Type build, milestone m-3, labels LANE-REPORT and McFrontend. The card has no McAdopt label, so card 1's McAdopt test does not judge it.
- Ids: MF-146 is in ~/Buildo-scratch/ids. round-287 is also there, but no prereg is written, so it stays claimed and unused (ledger ids are never reused). FE id: none. Migration: none.
- The orchestrator writes the queue row for this card before the fold check (D1); this plan cites the queue for nothing.
- Path: full plan stage. Not light: docs/specs is not on light.allow.

1. RULES QUOTED
- RR-1280, MORNING-DECISIONS.md:6985: "This is my concern - needs to be apart of the task plan or something added now - with the pre-checklist etc and all the planning".
- RR-1281, :6991: "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it".
- RR-1278, :6974: "I agree if the grounder agrees …". The grounder's changed point 2 is recorded under RR-1280 at :6988.
- RR-1242, :6762: "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen".
- RR-1238, :6742: no split after the plan.
- Spec 137 7.6 join rule (137_mcqueue.md:226): "At most 15 traps, one line each with its source. A trap joins on two cards or by name in an operator ruling". RR-1281 names trap 15.

2. THE FILES LINE (written once, into the Description, by the card tool)
The Files line is written once, in the Description; this plan refers to it and does not repeat it. It holds the card file, the new file docs/specs/02-web-admin/mcadopt-standard.md, Spec 137, Spec 126, Spec 135, Spec 136, the system map and the trap-count test.

Rule-list rows, checked against scripts/analysis/rule-lists.json by row glob:
- Card file: queue-records (no list).
- 137_mcqueue.md and 00_system_map.md: queue-records and specs-docs (eng-all).
- mcadopt-standard.md, 126, 135 and 136: specs-docs (eng-all) and specs-web-admin (surface-136).
- rule-lists.logic.test.ts: tests (eng-all). The compute-import row needs an import from scripts/lib/compute, which this file does not have.
- Resolved lists: eng-all, surface-136, plan-protocol (every_task), plus the m-3 increment and milestone lists.
- Generated outputs on the line: 136_mcfrontend_handbook.md and 00_system_map.md.
- Red evidence goes under docs/reports/lanes/ (exempt, always allowed).

Is a NEW unnumbered .md in docs/specs/02-web-admin accepted?
- spec-paths (src/tests/surfaces/spec-paths.infra.test.ts:16): only `NUMBERED_RE = /(?:^|\/)(13[56])_[^/]*\.md$/` is judged. An unnumbered file is outside it. Accepted.
- System map: the prefix becomes '99' when there is no number (generate-system-map.mjs:41-42), as for plan-protocol (00_system_map.md:24) and two_client_architecture.md, the two unnumbered specs today, both in 00-architecture. Sorting puts the row last in Web Admin, after :112.
- system-map.infra.test.ts:303 (canonical headings): accepted. The file has no Target Files headings.
- system-map.infra.test.ts:332: skips unnumbered files (`if (!id …) continue`).
- spec-split arm (vii): accepted only with one banner `> **Role: standard.**` from ROLE_VOCAB (:477-479). The file carries it.
- generate-target-files.mjs: no blocks, so no drift.
- check-spec-diff: not triggered.
- chk3: the globs are src/components/report/**, src/components/search/**, mobile/src/components/** and mobile/src/constants/report*. docs is not among them.
- Home kept unnumbered: docs/specs/02-web-admin is the McFrontend home (FE-16, spec-paths.infra.test.ts:1), and spec-paths.infra.test.ts:16 judges only files named 135_ or 136_.

3. THE EXACT TEXT OF EVERY EDIT

3a. NEW docs/specs/02-web-admin/mcadopt-standard.md
- 8,272 characters, measured with wc -m on the folded text. This is over the "about 6,000" guide. The excess is section 4 (the checklist keeps all 33 items, A1-A5, B1-B10, C1-C6, D1-D5, E1-E6, F1, one line each, in the checklist's own order) and the review's added riders.
- Left out: task-556's "ADDED bound overlap" item, which is specific to that card.
- Sources checked by reading:
- fe.05 (136:46), fe.06 (:49), fe.18 (:85), fe.34 (:133), fe.36 (:139), fe.47 (:172), fe.54 (:193).
- fe.39 (:148) holds "An empty field shows "Not yet evaluated", never 0".
- Spec 126 section 0b item 4 (126:75), item 6 (:77), item 8 (:79).
- RR-1198, 1221, 1238, 1248, 1251, 1260-1270, 1272, 1274-1276, 1278 and 1280-1281: each heading read in MORNING-DECISIONS.md.
- scripts/analysis/report-schema.mjs (--check at :25), scripts/surfaces/_schema/report-page.json and report-v2.decl.json exist.
- Changed from revision 8:
- Rule 2 now matches RR-1263 item 2 and RR-1198 exactly.
- The unsourced "operator 2026-11-20" rule is gone; the banner cites RR-1275 and the orchestrator's reading under RR-1276 instead.
- M2, M3 and M4 are conditional, so cards 1, 4 and 5 can answer them (section 10); Rule 1, Rule 7, M2 and M3 name the card or gate they wait on.
- The reality-check seat question has a "shows no field" exit.
- It names the Standard: line that card 1's test reads, alone on its own line.

```
#### McAdopt standard: adopting the approved phone report mock

**Status:** ACTIVE

> **Role: standard.** The one copy of the block every McAdopt card applies whole (Spec 137 section 7.6, trap 15; RR-1280, RR-1281). Cards name this file and never restate it. It condenses the rulings that apply (RR-1275) and replaces no handbook or rule list (the orchestrator's reading under RR-1276: the standard itself is unchanged, same handbooks, same suite).

A McAdopt card's Description carries this one line, alone on its own line, exactly:
Standard: docs/specs/02-web-admin/mcadopt-standard.md

#### 1. The mock is the standard
Design and wording are fixed by the approved phone report mock, the fields by the signed field table, and done is measured against the mock (RR-1263 item 7, RR-1276). A question the mock answers is read from it, not asked. Only the engine core (engine, motion, the engine's numbers) enters the repo, once, as the one shared engine; the scene, page files, mock-only texts and trial data never do; the page is rebuilt with existing components (Spec 126 section 0b item 8, dated note 2026-12-21; RR-1248, RR-1278, RR-1281).

#### 2. Rules that bind a builder
1. A card that changes what the report draws proves the app against the mock on its seven switches (text size, storeys, lot, lane, phone width, phone height, state) once ADOPT.COMPARE has folded; before that its plan says so (RR-1266).
2. Text at 130% works as on the mock; at 200% cut text is accepted and no line is added (RR-1263 item 2, RR-1198).
3. One standard element set for every option, in the existing report schema and its generator; no second structure (RR-1260, RR-1261, RR-1262).
4. Existing components, bindings and patterns only; say what is deleted and reused (Spec 126 section 0b item 4; RR-1267).
5. The server formats every value; the UI does no maths; every field binds to a closed source (fe.05, fe.18, fe.34).
6. An empty value reads "Not yet evaluated", never 0; disclosures always show (fe.06, fe.39, RR-1198).
7. An option shows only when its switch-on card adds it to the accepted list; the laneway option (o6) has no switch-on card and stays hidden (RR-1262, RR-1270 item 4).
8. 3D concept images ship and open at best fit; the City trial plan never ships (RR-1264, RR-1251).
9. The engine fits a concept to the option's max build by declared rules; the bubble shows style, fitted size and max build, never bedrooms or lot size; names come from the saved image file names (RR-1268, RR-1269, RR-1272, RR-1274).
10. Navigation is a route, tunables are data, every failure has a visible state (fe.36, fe.47, fe.54).
11. Nothing is cut; no card is split after its plan (RR-1221, RR-1238).
12. A ruling is quoted verbatim and lands as a register row with one lock or a dated note (Spec 126 section 0b item 6).

#### 3. Seat questions (paste unchanged into the seat prompt)
Integration. You are given the full mock (path and sha256), its signed field table, the whole McAdopt plan with every later card, and this card. Answer as finding lines. Backward: which existing files and tests read what this card moves, adds or deletes, and is each on the Files line or named not changed with a reason? Forward: do this card's parts fit the finished report as the mock and the later cards draw it, so that no later card must rework them? Name any part shaped only for this card.

Reality check. Your instruments are the report schema generator (scripts/analysis/report-schema.mjs and its outputs, the page table and its declaration) and real stored data, read only; not the parcel audit scripts. Answer as finding lines. First: for every mock field this card shows, is there a schema field, and does real stored data fill it for every option, lot type and state? Where it does not, what does the page show, and does it match the mock's state? If the card shows no field, say so. Second: do the values look plausible on screen?

#### 4. Checklist A to F (RR-1242; the plan carries every item with the section that meets it and a result line)
A1 Size at registration, file by file from git, tests apart, floor added; over the limits (build about 150,000 bytes, plan about 70,000 characters), split now.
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
E3 Station before the output review; the reviewer file committed before any fix.
E4 Reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number.
E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line.
E6 After the push line, no board write until he has pushed.
F1 Counts from the file; nothing called done without its result line; unverified marked.

#### 5. Fixed acceptance lines (every McAdopt card; each answered met with its evidence, or not applicable with a reason)
A card carries the ids M1 to M7, each with its answer; it does not copy the text of an M line.
M1. The plan answers trap 15 and applies this file whole.
M2. Where the card changes what the report draws, once ADOPT.COMPARE (card 1) has folded: its switch subset's evidence is generated, current to the page-table sha and green; each failed pair is fixed or ruled (RR-1266).
M3. report-schema.mjs --check is green; once ADOPT.GEN-1 has landed gate RS-13, strict (RS-13) for every option the card touches (RR-1262).
M4. Every shown field traces to the signed field table or a page-text key; no literal text or number in a binding (fe.05, fe.34).
M5. The card reports lines added and removed in mobile/src, src/lib and src/components, and what it deleted and reused (RR-1267).
M6. Both seat answers are on record as finding lines and ruled.
M7. No mock page file, mock-only text or trial data is in the diff (Spec 126 section 0b item 8). Field keys in the manifest and engine parity frames are engine or schema data, not mock-only text; mock labels and sample values are.
```

3b. Trap 15 in Spec 137
- Inserted as new line 241, after trap 14 (137_mcqueue.md:240) and before the dated note of 2026-12-11 (now :241, moving to :242). 306 characters, at or under the 320 cap.
```
15. A McAdopt card applies docs/specs/02-web-admin/mcadopt-standard.md whole: the mock as the standard, both seat questions with their instruments, checklist A to F with result lines, the fixed acceptance lines M1 to M7 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6985, :6991; RR-1280; RR-1281).
```
Checked by reading against the test pattern (src/tests/backlog/backlog-brief.logic.test.ts:127-133):
- The pattern: `items.forEach((l, k) => { if (!l.startsWith(`${k + 1}. `)) …; if (l.length > 320) …; if (!/\S+:\d+/.test(l)) … })` with `if (items.length < 1 || items.length > 15)`.
- The line starts "15. ", is 306 characters (ASCII) and matches \S+:\d+ ("MORNING-DECISIONS.md:6985"). With it, 7.6 holds exactly 15 numbered lines.
- The source lines, re-read now: RR-1280's verbatim line is :6985 (heading :6984); RR-1281's is :6991 (heading :6990).
- No "(one card)" marker: there are two sources and a ruling names the trap.
- SP5 (backlog-brief.logic.test.ts:449) is unaffected: the new line repeats none of its fragments.

3c. Spec 126 line 79 (item 8)
- Appended after one space at the end of the line, as items 10 and 11 carry their notes. No line moves.
- Line 79 is outside the mirror's generated blocks (126:208-354), so generate-spec-mirror.mjs cannot write it.
- The note names the mock by its role; its file and sha256 go to each card's seats and to the engine lock (scope ruling d).
- No backtick, no vertical bar, exactly one match of Dated note followed by a date.
- Precedents of the form:
- 126:81: "Dated note 2026-11-12 (M-246, prior text kept; McTest · McFrontend queue · lane R; MF-78..MF-82; operator, verbatim: …".
- 126:82: "Dated note 2026-11-11 (M-246, prior text kept; navigation lock · McFrontend queue · lanes G and R; MF-75)".
```
Dated note 2026-12-21 (M-246, prior text kept; MF-146 · McFrontend queue · lane mcadoptstd, task-558; RR-1263 item 7, RR-1276 (the mock as the standard for the report only), RR-1248, RR-1278, operator, verbatim, first words: "I agree if the grounder agrees" (MORNING-DECISIONS.md:6974); RR-1281, operator, verbatim: "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it" (MORNING-DECISIONS.md:6991)): the approved phone report mock is the standard for the report (that one mock only; Mock 10, the loading-animation mock, and every other mock, brief and export stay references, never copied; the mock's file and sha256 are given to each card's seats and to the engine lock, not pinned here, so a revision of the mock does not change this note). Its engine core (engine, motion and the engine's numbers; not its scene, page files, mock-only texts or trial data) enters the repo once as the one shared engine (RR-1248), under tests and the full suite; the repo copy is then the source and the mock's build reads it from the repo path. Its page files are not copied: the page is rebuilt with the app's existing components and measured against the mock. The adoption block is docs/specs/02-web-admin/mcadopt-standard.md.
```

3d. FE-48 row (Spec 135 line 70)
- Appended to the last (Status) cell after "Nothing checks the first sentence today.", before the closing " |".
- No backtick, no vertical bar, exactly one match of Dated note followed by a date.
- Precedents for a note in a Status cell:
- 135:71 (FE-49): "Dated note 2026-11-23 (M-246, prior text kept; MF-98 · McFrontend queue · lane BL-HB367, task-367; RR-0413, operator, verbatim …".
- 135:93 (FE-71): "Dated note 2026-12-20 (M-246, prior text kept; FE-71 · McFrontend queue · lane mcreno554, task-554 C2; …".
```
Dated note 2026-12-21 (M-246, prior text kept; MF-146 · McFrontend queue · lane mcadoptstd, task-558; RR-1278, operator, verbatim, first words: "I agree if the grounder agrees"; RR-1281, operator, verbatim: "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it"): 126:79 now carries the dated note of this date: the approved phone report mock is the standard for the report; its engine core (engine, motion, the engine's numbers) enters the repo once as the one shared engine; its scene, page files, mock-only texts and trial data are never copied; the rule holds for Mock 10 and every other mock, brief and export. This row's lock and status are unchanged; the lock is built by the first McAdopt engine card and is to allow exactly the engine core of the named mock and nothing else; the row's older words that the lock is task-434's are prior text, kept. The adoption block is docs/specs/02-web-admin/mcadopt-standard.md.
```
Why this text is safe for the parsers:
- statusOf reads the leading word (OWED) first (scripts/analysis/mcbylaws/cite-parse.mjs:80-89), so the row stays OWED.
- The note has no "OWED:" and no "OWED ->". It has no backtick, so locksOf (:68-75) gains no lock. It has no "|", so the row's cells do not change.
- It holds one "Dated note \d{4}" match (the later words "the dated note of this date" are lower case and carry no date). The handbook then prints only "+1 dated note" (generate-surface-handbook.mjs:43, :146; generate-bylaw-handbook.mjs:128).
- It is not a "Current reading" note, so READING_FRAME (:74) is not involved.
- The note-length test does not apply. It joins only the six tooling-kind lists, and queue-137 is off (rule-lists.logic.test.ts:1010-1011). Neither Spec 126 nor Spec 135 is among them.

3e. The re-pin, src/tests/backlog/rule-lists.logic.test.ts
- :1323: the title "…gives the 7 failure cases and still 14 traps" becomes "…gives the 7 failure cases and 15 traps (the failure-case lines are not traps)".
- :1326: `toHaveLength(14)` becomes `toHaveLength(15)`.

4. GENERATORS (B2), in order, in commit C2
1. After the Spec 135 edit: `node scripts/surfaces/generate-surface-handbook.mjs --write`, then `--check` (usage at :20-21).
 - It writes 136 line 176, which becomes "Status: OWED · lock owed: src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts · +1 dated note".
 - The header stays "Rules rendered: 74" (136:28).
 - It also rewrites surface-rule-map.json, expected byte-identical. Check with `git diff --quiet scripts/surfaces/_schema/surface-rule-map.json`. If it differs: restore both outputs of this generator (136_mcfrontend_handbook.md and surface-rule-map.json) to their committed text, record the diff in the lane notes, and a grounder rules (E2) before 4.1 is run again.
 - At the head, `--check` exits 0, "up to date (74 rules)".
2. After the new file: `npm run system-map`, which runs node scripts/generate-system-map.mjs (package.json:21). It has no --check; the check is system-map.infra.test.ts:28-31.
 - One row is appended after 00_system_map.md:112: "| 99 | `02-web-admin/mcadopt-standard.md` | McAdopt standard: adopting the approved phone report mock | — | — | ACTIVE |".
 - The lines after it shift down by one.
 - At the head the committed map equals buildSystemMap().md (checked read-only; 121 specs).
3. Spec 137: nothing is written. The hash is computed (rule-lists.mjs:88) and moves from fada09fc2c1c to a new value.
4. Checks that write nothing:
 - `node scripts/analysis/spec-split-check.mjs --check` (arm vii, role banner).
 - `node scripts/analysis/rule-lists.mjs page --check` (current at the head; 136 stays 1 part).
 - `node scripts/analysis/backlog-brief.mjs --task task-558 --lane mcadoptstd --planner`: prints 15 traps and the new hash line.
5. Not run: generate-spec-mirror.mjs. Line 79 is outside its blocks, no test calls it (git grep in src/tests: none), and 126:275 records that it throws at the tip.

5. TESTS FIRST AND STEPS
C1, red:
- Re-pin :1323 and :1326 to 15.
- Run that file with the repo's unit test runner, filtered to FP1 (the -t FP1 form). It must fail with "expected length 15, received 14". Save the output to docs/reports/lanes/<date>/mcadoptstd/red-C1.out.
- Commit (form in section 7).
- No other test turns red in C1.
C2, the work, in this order:
1. Add the new file.
2. Insert trap 15.
3. Append the 126:79 note and the FE-48 note, each only if its line does not yet hold the text task-558 (grep the line first); a line found with the note twice is restored from the last commit and appended once.
4. Run generator steps 4.1, 4.2 and 4.4.
5. Run green, using the runner on these files:
 - rule-lists.logic.test.ts (FP1 now 15).
 - backlog-brief.logic.test.ts (KT1 :137, KT2 :169, KB1 :338, PB1 :419, SP5 :449).
 - backlog-lane.logic.test.ts (ktBlock :767-769, :1397).
 - system-map.infra.test.ts.
 - src/tests/surfaces/handbook-rule-map.logic.test.ts.
 - src/tests/spec-split.infra.test.ts.
 - src/tests/spec132-handbook-roles.logic.test.ts.
 - src/tests/surfaces/spec-paths.infra.test.ts.
 - src/tests/surfaces/contract-binding.logic.test.ts and src/tests/surfaces/render-smoke.logic.test.ts (both parse 135 rows).
6. One-copy check: `git grep -n "Rules that bind a builder" -- . ':!backlog/tasks/task-558*' ':!docs/reports/reviews/task-558'` returns the new file only.
7. Commit.
Tests that turn red inside C2 and go green in the same commit: the system-map drift lock until step 4.2, and the handbook drift lock until step 4.1. No other count pin moves: git grep found no pin of the hash and no other "14 traps" pin in scripts or src/tests.
Then: the station, the output review, close and fold by the tools (E3-E5).

6. DRIFT LOCKS
- system-map.infra.test.ts:28-31.
- handbook-rule-map.logic.test.ts. Its only note-count pin is fe.02 at :189.
- spec-split.infra.test.ts, which runs the real-tree --check.
- rule-lists page --check.
All green at C2.

7. COMMITS AND TRAILERS
Commit 0 / prereg / panel: none.
- Gate rule, panel.mjs:11-13: "a McFrontend surface path (the policy's `frontend` list) also needs `docs/reports/panels/<MF-n>.json`, named by `McFrontend-Task`".
- cite-arms.mjs:7-9: "a commit touching a McFrontend surface path … gets a SECOND, independent judgement: `McFrontend-Task: MF-n`, the task's newest prereg-<MF-n>-<k>.json in the PARENT tree".
- The commit gate's fast path (scripts/analysis/mcbylaws/gate.mjs:322) runs only for layer23, literal-scope, DB-scope or frontend paths. The frontend globs are scripts/surfaces/**, src/lib/surfaces/**, src/tests/surfaces/**, src/tests/fixtures/surfaces/**, src/components/surfaces/**, mobile/src/components/surfaces/**, mobile/src/vendor/rnr/**, mobile/components.json, src/app/(maxbld)/** and src/components/report/** (mcbylaws/protected-paths.json). No path on this Files line is among them.
- Spec 135 is on the "protected" list. That list only adds the push-time "Approve this push?" prompt (gate.mjs:625-640), which the operator answers.
- Precedent: 49c2b7226 (task-536) added dated notes to Spec 135 rows with Spec 136 regenerated, with no prereg and no McFrontend-Task trailer.
- If 4.1 ever changes surface-rule-map.json, that path is a frontend path and needs the prereg and panel. That is why it is restored and sent to a grounder, not committed.

C1:
- Message: "test(137_mcqueue): task-558 C1, the known-traps count pin moves from 14 to 15, proven red before the fifteenth trap lands"
- Trailers: Task: task-558; Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
- Precedent for a red-only commit: commit 4564c111d (a red-only test commit).

C2:
- Message: "docs(137_mcqueue): task-558 C2, the one McAdopt standard file, the fifteenth known trap naming it, and the dated notes on the mock rule in Spec 126 item 8 and its register row; Spec 136 and the system map regenerated"
- Trailers:
- Operator-Ruling: RR-1280 (2026-12-21, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6985, "This is my concern - needs to be apart of the task plan or something added now - with the pre-checklist etc and all the planning"), RR-1281 (2026-12-21, :6991, "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it"), RR-1278 (2026-12-21, :6974, "I agree if the grounder agrees"), RR-1242 (2026-12-21, :6762)
- Spec-diff: Spec 137 section 7.6 gains one trap line; Spec 126 item 8 and its register row gain one dated note each; one new spec file; Spec 136 and the system map regenerated
- Task: task-558
- Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
- Both messages avoid every M-n, LC-n, R-XX, INV-n, BOOT-1 and FE-n token (cite-parse.mjs:11, :31). The row is named in words ("its register row"). "M-246" stays only in the spec text.
- A refused hook means stop and report; never bypass.

8. DATABASE: none.

9. READERS (B1, traced by reading at 41089b6bf; the tool list READERS-558-tool.out reconciled)
On the Files line: src/tests/backlog/rule-lists.logic.test.ts (the trap-count pin, re-pinned to 15); docs/specs/02-web-admin/136_mcfrontend_handbook.md and docs/specs/00-architecture/00_system_map.md (generated; fe.48 gains +1 dated note and the map gains one row).

src/tests/fixtures/surfaces/: not changed, these are captured render goldens of surfaces; screen-fixture.ts links them only because a golden holds the Spec 126 path as its spec field value (sections 11a.7 and 11b.2, neither edited here); none holds the text of Spec 126 line 79, the FE-48 row, the handbook line, Spec 137 or the system map, and neither generator this card runs writes any of them; read through screen-fixture.ts:48; one reason holds for all files: only the Spec 126 path with a section number is held
src/tests/fixtures/report-page/: not changed, these are page-capture goldens and props goldens written by report-page-capture and the phone golden test, not by this card; backlog-fold.logic.test.ts and rule-lists.logic.test.ts name this folder only as a path string in a temporary board or a light-path check, and no file here holds any text this card edits; 56 files hold the Spec 126 path with a section number (11a.7 or 11b.2) as a spec field value, and neither the path nor those sections move; read at backlog-fold.logic.test.ts:84 and rule-lists.logic.test.ts:1463; one reason holds for all files: they are goldens this card does not write
scripts/analysis/gates/rule-map.mjs: not changed, it holds the Spec 136 path as the constant SURFACE_HANDBOOK_REL and the generator registry; the path does not move, and Spec 136 has no generated size cap in the split manifest; read at rule-map.mjs:25
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it parses Spec 135 rows only for FE ids a DONE queue row owns; FE-48 stays OWED with the same lock, so the MF-146 row owns no FE row (section 12 D1); read at mcbylaws-queue-check.mjs:25
scripts/analysis/rule-lists.mjs: not changed, knownTraps reads the 7.6 section at run time, so the count of 15 and the new hash come out with no code change; read at rule-lists.mjs:73 and :84-88
scripts/violations/generate-surface-registry.mjs: not changed, it uses the Spec 126 path only as text inside the SPEC LINK lines it writes (lines 939 and 1308) and never reads the file; read at generate-surface-registry.mjs:92
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs: not changed, it is a CLI driver for the gate tests, which build their own temporary repos with a synthetic Spec 135; the real register is not read; read at mcbylaws-frontend.logic.test.ts:327 and mcbylaws-gate.logic.test.ts:22
src/tests/backlog/backlog-brief.logic.test.ts: not changed, line 112 pins the cite 137_mcqueue.md:84, which does not move because the insert is at line 241; KT1 allows 15 traps, and KT2, KB1, PB1 and SP5 read the live section
src/tests/backlog/backlog-fold.logic.test.ts: not changed, line 594 reads the 7.4 line that begins A lane is folded, which this card leaves alone; the goldens it names are written into a temporary board only
src/tests/backlog/backlog-lane.logic.test.ts: not changed, line 441 counts the task-515 and task-483 dated notes, which this card leaves alone; ktBlock builds its expected block from the live trap list
src/tests/backlog/check-backlog-task.logic.test.ts: not changed, line 60 writes a stand-in Spec 137 into a temporary repo to test the task hook; the real file is not read
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, line 338 counts the FE rows of the real register, and this card adds no FE row
src/tests/mcbylaws-queue-fe.logic.test.ts: not changed, line 23 writes its own synthetic register into a temporary repo; the real Spec 135 is not read
src/tests/deepseek-exec-policy-parity.infra.test.ts: not changed, line 74 checks that the system map path is on the reserved list of exec-policy.json; the path does not move
src/tests/gate-spec-diff.infra.test.ts: not changed, line 99 feeds the system map path to specDiffDecision as a staged name; no file content is read
src/tests/mcbylaws-frontend.logic.test.ts: not changed, line 279 writes its own synthetic REG135 register into a temporary repo; the real Spec 135 row text is not read
src/tests/mcbylaws-gate.logic.test.ts: not changed, line 566 writes its own feRegister text into a temporary repo, so the real FE-48 row does not reach this test
src/tests/spec-notes-1b.logic.test.ts: not changed, it reads the one Spec 126 line carrying the FIX.SPECS task-376 note marker, and the new note on line 79 does not hold that marker
src/tests/spec134-resolve-bylaws.logic.test.ts: not changed, line 39 matches the Spec 134 row of the system map by its own text, and adding the new 02-web-admin row does not change that row
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, line 3 is a comment cite of item 8 naming Mock 10, and the exception in the new notes covers the phone report mock only
src/tests/surfaces/contract-binding.logic.test.ts: not changed, it parses Spec 135 with parseRegisterRows, and FE-48 keeps status OWED and its one lock because the note has no backtick and no OWED marker
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, line 491 pins the Spec 136 path constant; the drift lock passes once the handbook is regenerated in step 4.1, and only fe.02 has a note-count pin
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Status block at the top of Spec 126 and the 11b.3 headings, not section 0b line 79
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, it checks each lock path in the register; the FE-48 lock path and its OWED status are unchanged and the note adds no backticked path
src/tests/surfaces/render-smoke.logic.test.ts: not changed, it parses Spec 135 rows for status and locks, both unchanged for FE-48 because the note starts after the existing OWED text
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, its note windows start at the RULES.ACC anchors at Spec 126 lines 814 and 1021 and at the FE-39 row; a note added at line 79 or on the FE-48 row lies outside those windows
src/tests/surfaces/screen-fixture.ts: not changed, it is a fixture writer that puts the Spec 126 path string into temporary goldens as a spec field; the path does not move; read at screen-fixture.ts:48
src/tests/surfaces/spec-paths.infra.test.ts: not changed, it judges only files named 135_ or 136_ (NUMBERED_RE at line 16), so the unnumbered new file and the edited 135 and 136 at their ruled paths pass
src/tests/system-map.infra.test.ts: not changed, its drift lock passes after npm run system-map, and the new file has no Target Files section and no number for the heading or step checks; drift lock at :28-31, unnumbered files skipped at :332
src/tests/spec-split.infra.test.ts: not changed, its real-tree check passes because the new file carries exactly one Role standard banner, as arm vii requires; the real-tree check is at :102-103
src/tests/spec132-handbook-roles.logic.test.ts: not changed, it pins the role banners of Specs 122 to 132 by name and the role vocabulary, and neither moves
mobile/src/lib/buildScene.ts: not changed, line 11 cites Mock 10 as a reference never copied, and the exception in the new notes covers the phone report mock only
mobile/src/lib/buildFrame.ts: not changed, lines 11 and 19 cite Mock 10 as a reference never copied, and the exception in the new notes covers the phone report mock only
mobile/src/constants/buildAnimation.ts: not changed, line 10 cites Mock 10 as a reference never copied, and the exception in the new notes covers the phone report mock only
.claude/review-templates/packs/fe-126-p1.md: not changed, it is a review pack snapshot of Spec 126 lines 1 to 105 taken at an earlier head (line 2), with item 8 at its line 85; this card does not rebuild review packs
scripts/analysis/backlog-brief.mjs: not changed, the planner brief prints the live 7.6 lines and the hash computed by knownTraps; read at backlog-brief.mjs:47
scripts/surfaces/generate-surface-handbook.mjs: not changed, it is the generator run in step 4.1; a dated note in a Status cell changes only the printed note count; read at generate-surface-handbook.mjs:35 and :43
scripts/surfaces/_schema/surface-rule-map.json: not changed, its FE-48 entry holds id, kind, status and source with no note count, so the regenerated file is byte-identical (checked in step 4.1)
scripts/analysis/spec-split-check.mjs: not changed, arm vii accepts the new file because it has the one standard banner, and none of the edited specs has a budget or a size cap; read at spec-split-check.mjs:499-514 and :535-552
scripts/analysis/generate-target-files.mjs: not changed, the new file carries no target-files or chain block, so nothing is planned or drifted for it; read at generate-target-files.mjs:330-332
scripts/generate-system-map.mjs: not changed, it is the generator run in step 4.2 and gives the unnumbered file prefix 99 and the status ACTIVE; read at generate-system-map.mjs:42, :55-58 and :89-93
scripts/violations/generate-spec-mirror.mjs: not changed, it writes only the generated blocks at Spec 126 lines 208 to 354, never line 79
scripts/analysis/mcbylaws/cite-parse.mjs: not changed, statusOf reads the leading OWED of the FE-48 cell first, and locksOf finds no new backticked test path in the note; read at cite-parse.mjs:68 and :77
scripts/analysis/policy-checks/chk3-nothing-new.mjs: not changed, docs/specs matches none of the chk3 component globs in policy-config.json; read at chk3-nothing-new.mjs:13 and :18
scripts/hooks/pin-tests.mjs: not changed, it maps contract-binding and render-smoke as readers of Spec 135, and both are traced above as unaffected; read at pin-tests.mjs:54 and :59
scripts/analysis/gates/mobile-literals.mjs: not changed, it cites Spec 136 lines 46 and 163, which keep their place since only line 176 changes in content
scripts/audit_all_specs.mjs: not changed, it lists docs/specs without recursion (line 49), so a file in a subfolder such as 02-web-admin is not read
scripts/harvest-tests.mjs: not changed, it lists docs/specs without recursion (line 68) and is run only by npm run spec:tests, which no test calls
scripts/analysis/rule-lists.json: not changed, no row or list moves, and the rule-lists page stays current with Spec 136 still one part; the new file falls under the rows at rule-lists.json:240 and :252
docs/reports/generated/rule-lists-by-kind.md: not changed, page --check reports it current and the 136 list stays one part after the added note count; the page path is read at rule-lists.mjs:898
- Open plans carrying a trap hash: see section 13.

10. SEAT QUESTIONS FOR THIS CARD'S REVIEW (operator's request; paste unchanged)
Integration. You are given the whole of revision 8 (~/Buildo-scratch/plan-phone-adoption-20261216/PLAN-PHONE-ADOPTION-revision8-planner-handback.txt, Part 1, its ten cards), this plan, and the board at its head. Answer as finding lines. Backward: which existing files and tests read what this card adds or changes (the new spec file in docs/specs/02-web-admin, Spec 137 section 7.6 and its hash, Spec 126 line 79, the FE-48 row, Spec 136, the system map, the trap-count pin), and is each on the Files line or named not changed with a reason? Forward: can each of the ten adoption cards answer trap 15 and carry M1 to M7 exactly as written? Name any line that does not fit a card: for example COMPARE, which builds the comparison tool (M2); ENGINE-1 and ENGINE-2, which show no report field (M4, the reality-check question); or GEN-1, which lands the per-option view M3 waits for. Can card 1's McAdopt test read the Standard: line as this file states it? Does trap 15's wording leave every non-adoption card a clean "not applicable"?
Reality check. Your instruments are the real files, read only. Answer as finding lines. For every source the new file, the trap line and the two notes cite (each fe id in Spec 136, each RR id in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, each Spec 126 item, each path, the two MORNING-DECISIONS.md line numbers), does it exist, and does it say what the text claims? Then: is each checklist line in section 4 of the file the same item as PRE-PLAN-CHECKLIST.txt's line of the same letter?

Forward fit as I read it:
- M2, M3 and M4 are written conditionally for this reason: COMPARE is card 1, the per-option view lands in GEN-1 (card 2), the signed field table arrives in GEN-2 (card 3), and the engine cards show no field.
- Card 1's test reads the line form `Standard: docs/specs/02-web-admin/mcadopt-standard.md`, alone on its own line (revision 8 Part 1, "Every card").

11. SIZE BY GROUP (bytes of review diff, with -U3 context measured from the files)
| group | bytes |
|---|---|
| new file | 8,300 |
| Spec 135 :70 (old and new row, plus context :67-73 of 13,603) | 17,000 |
| Spec 126 :79 (old and new line, plus context :76-82 of 7,689) | 10,200 |
| Spec 137 trap line (context 2,726) | 3,100 |
| Spec 136 :176 (context 1,002) | 1,200 |
| system map row (context 2,914) | 3,100 |
| test re-pin | 1,500 |
| card file (status, notes, summary) | 6,000 |
| red evidence | 0 (docs/reports/lanes/** is exempt) |
| Total | about 50,400 |
Estimate: one lane step of two commits (C1, C2), GUESS; the size, about 50,400 bytes, is MEASURED from the files by group, above.
- Generated outputs counted: 2 (136 and the map).
- Registration figures: expected 59,000, stop 80,000 (card). The measured groups come under the expected figure. The stop stays 80,000, within Spec 137:209's 80,000 per part. No split (RR-1238).
- The range is measured at close with --review-diff; if it passes the stop, Spec 137:209 allows a second part.

12. CHECKLIST (PRE-PLAN-CHECKLIST.txt, every item, in its own letters). Result column: A1 to A4, B4, B6, B9 and B10 carry their result now; every other row is filled when its step runs, in the lane NEXT.md ticks (E1) and the close record, never in this plan after review (C6); F1 checks at close that no row is blank.
| item | met by | Result |
|---|---|---|
| A1 size at registration | card: 59k, stop 80k; section 11 | measured 50,400 bytes by group (section 11), expected 59,000, stop 80,000, under both |
| A2 files and readers first | A2-READERS.txt reconciled in section 9 | section 9 lists every reader found by grep and by the tool |
| A3 ids claimed and free | MF-146 and round-287 in ~/Buildo-scratch/ids; section 0 | MF-146 and round-287 are claimed in the ledger; MF-146 is in no spec at the head; round-287 stays unused |
| A4 operator choices settled | RR-1278, RR-1281 (no tool card); nothing open | RR-1278 and RR-1281 settle the choices; no tool card; nothing open |
| A5 7.6 texts outside a plan window | section 13 (task-524 condition); result ticked by the orchestrator at this step, recorded at close | |
| B1 not-changed lines traced by reading | section 9; result ticked by the orchestrator at this step, recorded at close | |
| B2 generators: order, flags, written files | section 4; result ticked by the lane in NEXT.md at this step | |
| B3 Files line | section 2; result ticked by the orchestrator at this step, recorded at close | |
| B4 id row, test, red evidence in one commit | not applicable, no register row or id row is added | not applicable, no row is added |
| B5 size by group and stop | section 11; result ticked by the lane in NEXT.md at this step | |
| B6 database steps | none, section 8 | none, section 8 |
| B7 traps and failure paths in the tool's form | the tail; result ticked by the orchestrator at this step, recorded at close | |
| B8 no queue or card-file cites | whole plan (the queue's next-id line is named only as the orchestrator's D1 step); result ticked by the orchestrator at this step, recorded at close | |
| B9 prereg ids RULED | not applicable, no prereg (section 7) | not applicable, no prereg |
| B10 migration step reports | not applicable, no migration | not applicable, no migration |
| C1 lens prompt measured, bound set once | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| C2 plan-readers, then the dry run | orchestrator, after the Files line is written; result ticked by the orchestrator at this step, recorded at close | |
| C3 seats as asked | section 10; result ticked by the orchestrator at this step, recorded at close | |
| C4 grounder rules every finding first | GROUNDER-PLAN.md; result ticked by the orchestrator at this step, recorded at close | |
| C5 one fold, length stated | planner; result ticked by the orchestrator at this step, recorded at close | |
| C6 post step re-run after any edit | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| D1 queue row for this card, owning no FE row (the FE-48 row stays OWED and mcbylaws-queue-check.mjs refuses a DONE row that owns an OWED FE id), and the next-free line, committed before the final re-issue | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| D2 card notes before the fold check (including the AC#1 note, section 15) | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| D3 fold check, save, plan-prep commit | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| D4 name scan of the brief | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| D5 launch dry run, launch, one Agent call | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| E1 checklist in NEXT.md; wide related run at the first edit | lane (the section 5 test list); result ticked by the lane in NEXT.md at this step | |
| E2 off-list write or size goes to a grounder | lane (rule map in 4.1); result ticked by the lane in NEXT.md at this step | |
| E3 station before the output review; reviewer file first | lane; result ticked by the lane in NEXT.md at this step | |
| E4 reviewer brief and Fixed lines from git | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| E5 close, fold, queue row BUILT, station, push check, push line | orchestrator; fold only under section 13; result ticked by the orchestrator at this step, recorded at close | |
| E6 no board write until he pushes | orchestrator; result ticked by the orchestrator at this step, recorded at close | |
| F1 counts from files; result lines; unverified marked | whole plan; result ticked by the orchestrator at this step, recorded at close | |

13. PLANS IN FLIGHT WHOSE TRAP HASH THIS MOVES
- The board holds fada09fc2c1c. No open card carries it; only BUILT cards do. Open cards carry the older dd765dcdab10: task-126, 505, 524 and 546 (LATER) and task-496 (RUNNING).
- The hash is checked only in plan-prep review (rule-lists.mjs:1024-1030). backlog-lane.mjs, check-lane-close.mjs and backlog-fold.mjs do not read it (grep: none).
- This card's Spec 137 edit reaches the board only at its fold.
- Nothing must happen to task-524 first; folding is allowed. At E5 the orchestrator checks with backlog-next that no plan-prep run (review, post or commit) is in progress for task-524 (LATER, PLAN-IN-REVIEW, refresh record docs/reports/reviews/task-524/REFRESH-PLAN-7.md at 1d712ba4c) or any other card between review and launch; if one starts before the fold, the fold waits until it ends.
- After the fold:
- Any open plan that is reviewed again (524, 126, 505, 546) takes the new line from `backlog-brief.mjs --planner` and adds a "15:" line ("15: not applicable, …" for a non-adoption card). That is a plan edit, so it goes through `plan-prep review --new-round` (C6).
- `plan-prep refresh` moves cites only. None of these cards' grounder files cites Spec 137 at line 241 or later (grep: only task-556's do).
- task-496 is RUNNING and unaffected.

14. NOT BUILT
- The tool card (RR-1281). No hook, gate, brief or rule-lists.json row is edited, so the grounder's whole-list row option is not taken.
- The McAdopt card test: card 1 builds it.
- The FE-48 lock src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts: card 4 builds it, extended by the grounder's purity and sha checks and limited to the engine-core exception; card 4's FE-48 lock skips card files and review records, which quote the mock markers.
- A seat-prompt generator; the seat questions stay pasted by hand from section 3 of the file.
- The Spec 08 A7 note (the grounder called it optional).
- An edit to the pipeline-reality-check agent definition (overridden by the brief instead).
- The mock build's sha check against the repo copy (scratch only; CI cannot see it).
- Carried items (trap 14): GROUNDER-MOCK-RULE's lock extension and the module form go to cards 4 and 5 (revision 8 Part 1). The sampleScene.ts path correction is already in revision 8 card 5.

15. POINT FOR THE ORCHESTRATOR (before D2)
- AC#1 says there is "no second copy of its text anywhere in the repo". This plan holds the full file text on the card (backlog/tasks), and the review records (docs/reports/reviews/task-558/) will copy it too.
- Recommended: a card note before the fold check reading AC#1 as "outside this card's own plan records (its card file and docs/reports/reviews/task-558/)". For card 1: the test reads the ids M1 to M7 and the line Standard: <path> alone on a line in the Description; the one-copy scan excludes only this card's file and docs/reports/reviews/task-558.

16. WHAT I COULD NOT VERIFY
- That none of the long-stale RUNNING cards (236, 307, 366 and others) changes 137, 126, 135, 136 or the map. The orchestrator re-checks at launch (trap 4).
- That spec-split-check's other arms (budgets, citations) pass for the new file. They are run in step 4.4.
- That the handbook prints exactly "+1 dated note" on fe.48. Inferred from the generator code.
- That the rule map is byte-identical after --write. Inferred from the code; checked in 4.1.
- That the pre-commit run accepts the red-only C1 commit. task-556 C1 is the precedent.
- Checked by reading: neither script recurses into docs/specs subfolders and no test in src/tests names them.
- That every tool that might re-read the closed task-556 and task-528 records' cites to Spec 137:241 does not exist.
- plan-readers output: not run, because there is no Files line on the card yet.
- The existing text of 126:79 cites :1058 for the report sub-note item 5; at the head that line is the 11b.6 heading; the prior text is kept and not corrected here.

Failure-path block:
null: not applicable, this card changes spec text and one count pin; no code path reads a value that could be null.
link expired: not applicable, this card adds no signed link and no cached link; it is spec text and one test re-pin only.
request fails: not applicable, no request is made by anything this card adds; the generators read local files only.
row absent: not applicable, no database row is read or written; the register row FE-48 gains a note and keeps its status.
user not entitled: not applicable, no user-facing path or entitlement check is added or changed by these text edits.
Reduce Motion: not applicable, there is no animation or UI change; the engine and motion rules are text for later cards.
read error: not applicable, no runtime read is added; the generators already fail closed on a bad input file.

Database: adds no table, the card edits spec text, regenerates two documents and re-pins one test count

Ids claimed: MF-146

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
1: applies, section 5 C1. The trap-count pin moves once, 14 to 15, in C1 only; no second commit moves it, so one re-pin is planned.
2: applies, sections 2 and 4. Spec 136 and the system map are on the Files line with their generators and order; the rule map is checked byte-identical.
3: applies, section 7. The messages name the row in words, with no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE-n token.
4: applies, the plan heading and section 16. Every cite was re-read at 41089b6bf; the orchestrator re-checks the running lanes at launch.
5: not applicable, no page-table key is added or removed; the card edits spec text and one backlog test pin only.
6: not applicable, the one new file is docs/specs/02-web-admin/mcadopt-standard.md, outside every chk3 component glob in policy-config.json.
7: applies, sections 5 and 9. The count pin rule-lists.logic.test.ts:1326 is re-pinned and every other pin found by grep is named not changed.
8: not applicable, the card adds no flag; nothing reads a new data source or holds a new value at run time.
9: not applicable, no golden is captured or carried over; the two generated documents are written by their own generators.
10: applies, section 2. The Files list is written once, in the Description, by the card tool.
11: not applicable, the card writes no loop round or tool record of its own; review records follow the tools' next-number rule.
12: not applicable, there is no UI change; the file only states rules that later cards apply to the phone layout.
13: applies, section 3a rule 6. "Not yet evaluated" is copied from fe.39 (136:148) and RR-1198 and names both sources.
14: applies, section 14. The GROUNDER-MOCK-RULE items (lock extension, module form, sampleScene path) are carried to cards 4 and 5 in the not-built list.
Trap 15 (added by this card; the board holds 14 until the fold, so it takes no numbered line here): this card is its source and lands it. It is not a McAdopt card, so the file's acceptance lines do not bind it. It still meets RR-1242 and RR-1279 through sections 10 and 12.

Plan review round 1: 29 folded, 0 task, 0 ruling, 7 wontfix, 0 pile; grounder docs/reports/reviews/task-558/GROUNDER-PLAN.md; triage docs/reports/reviews/task-558/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded read at rule-map.mjs
plan-compliance-inc-1#2 MED folded A1 to A4, B4, B6, B9
plan-compliance-ms-1#1 MED folded result ticked by the
plan-compliance-ms-1#2 MED folded read at backlog-fold
plan-compliance-plan-protocol#1 MED folded read at spec-split-c
plan-compliance-surface-136#1 MED folded every other row is f
plan-compliance-surface-136#3 MED folded traced by reading at
plan-error-paths#2 MED folded the one-copy scan ex
integration#4 MED folded A McAdopt card's Des
integration#5 MED folded once ADOPT.COMPARE h
reality-check#1 MED folded the integration seat
regression#1 MED folded Mock 10, the loading

## Implementation Notes
2026-12-22 taken on the board at lane launch (lane mcadoptstd, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptstd, branch wf2/mcadoptstd), RR-0240

## References
- docs/reports/reviews/task-558/GROUNDER-PLAN.md
- docs/reports/reviews/task-558/TRIAGE-PLAN.md
- docs/reports/reviews/task-558/seat-integration-1.md
- docs/reports/reviews/task-558/seat-reality-check-1.md
- docs/reports/reviews/task-558/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows (names RR-0413) — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)

## Prior reviews and lane reports
### task-558 (this task)
- docs/reports/reviews/task-558/FINDINGS-PLAN.md
- docs/reports/reviews/task-558/FOLD-CHECK-2.md
- docs/reports/reviews/task-558/FOLD-CHECK.md
- docs/reports/reviews/task-558/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-558/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-558/GROUNDER-PLAN.md
- docs/reports/reviews/task-558/READERS-PLAN.md
- docs/reports/reviews/task-558/TRIAGE-PLAN.md
- docs/reports/reviews/task-558/seat-integration-1.md
- docs/reports/reviews/task-558/seat-reality-check-1.md
- docs/reports/reviews/task-558/seat-regression-1.md

## Dependencies
- (none)
