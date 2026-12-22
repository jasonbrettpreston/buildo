Seat: integration
Head: 41089b6bfbf9c407219fd5fde64724eb7bc3cdfd
Plan: task-558 at 41089b6bfbf9c407219fd5fde64724eb7bc3cdfd (PLAN-558-v2)

Method. I read the plan, the card's Files line, revision 8 Part 0 to Part 2, and the question file. At head 41089b6 I used git grep, git show and file reads only, and ran nothing. HEAD differs from the plan's 9634b2713 and 748160d1c only in the card file, so the plan's cites to other files hold. I read the code behind the plan's "not changed" reasons and the two fixture folders (every file in each). I also read the Spec 137 7.6 text, the trap and hash readers, the Spec 135 FE-48 parsers and the system-map and spec-split code on an unnumbered file. I then fitted the file's Rules 1 to 12, seat questions and M1 to M7 to each of the ten cards.

### integration#1 NIT: The backward side holds. I found no reader of what this card adds or changes that breaks, and none that is missing from the Files line or the "not changed" list in a way that would fail a build, test or hook.
Evidence. scripts/analysis/rule-lists.mjs:79 `const items = sec.split('\n').filter((l) => /^\d+\. /.test(l));` The list length is read live, so the count and hash need no code change. src/tests/backlog/rule-lists.logic.test.ts:1326 `expect(kt?.items).toHaveLength(14);` is the only pin of 14 in the tests; the other `toHaveLength(14)` hits are on unrelated lists. backlog-lane.logic.test.ts:1398 builds its out-of-range number as `(KT?.items.length ?? 0) + 1`, so it moves with the list.
Fix. None. I checked these by reading:
- Trap line 15 is 306 characters (measured), starts "15. " and matches `\S+:\d+`, so KT1 at backlog-brief.logic.test.ts:127-133 passes with exactly 15 items. The 15-item cap is 1..15.
- The two MORNING-DECISIONS lines quoted exist: :6985 holds RR-1280's verbatim text and :6991 holds RR-1281's.
- knownTrapsError matches only `^[-*]?\s*(\d+):\s*(applies|not applicable),`. The plan's last line, "Trap 15 (added by this card; ...", is therefore not read as a trap line.
- Only BUILT cards carry sha256:fada09fc2c1c at head: 132, 138, 547, 552, 553, 554, 555, 556 and 558 itself, which is LATER. No other open card carries it, so section 13 is true.
- Nothing in scripts or src/tests pins the hash. The sha256 hits in tests are dummy values.
- No file outside backlog/ and docs/reports/ cites 137_mcqueue.md at line 241 or later.

### integration#2 LOW: The reason given for src/tests/fixtures/report-page/ is incomplete. It is true that no file there holds a text this card edits, but 56 files there hold the Spec 126 path as a "spec" field value, and the plan names this link only for the other folder.
Evidence. src/tests/fixtures/report-page/entered.admin.json (and 55 siblings) carries `"spec": "docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7"` (40 files) or `... 11b.2` (16 files). src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json:3 carries `"spec": "docs/specs/02-web-admin/126_maxbld_surface_standard.md#11a.7"` (72 files). The plan's folder line at card line 265 says only that the folder is "page-capture goldens and props goldens ... no file here holds any text this card edits".
Fix. In plan section 9, add to the report-page line: "56 files hold the Spec 126 path with a section number as a spec field value; the path and the sections 11a.7 and 11b.2 do not move." I grepped both folders for 137_mcqueue, 136_mcfrontend, 135_mcfrontend, 00_system_map, FE-48, mcadopt, "Known trap", "0b item 8" and fada09fc, and found no match. The surfaces folder line (card line 264) is accurate as written.

### integration#3 LOW: The plan omits some places that hold the text of Spec 126 item 8 and the FE-48 row, and some tests that read Spec 135 or 136. All are harmless, so each needs a "not changed" line rather than an edit.
Evidence.
- .claude/review-templates/packs/fe-126-p1.md:85 holds `8. **Scratch mocks are design inputs only.** Mocks, briefs, Stitch exports and research` as a verbatim copy. Its header at :2 says "source file blob b6df4533209e, ... repo head 5357e5bc8 at build", so it is a snapshot made by a script. No script or test names it; the only "review-templates" readers are the review tools and review-templates.logic.test.ts, and none reads a pack against its source blob.
- src/tests/backlog/rule-lists-table.logic.test.ts:338 `const n = readFeRows(fs.readFileSync(path.join(ROOT, REGISTER_REL), 'utf8')).length;` pins only the FE row count, which does not change. Its test N2 resolves Specs 126 and 135 to the list surface-136 only. The new file sits under the specs-web-admin row, which resolves the same way.
- src/tests/mcbylaws-queue-fe.logic.test.ts:23 `if (reg !== null) r.write(FE_REGISTER, reg);` writes a register into a temporary repo, so it is synthetic. I read only line 23 and did not trace the rest of the file.
- src/tests/surfaces/build-animation-content.logic.test.ts:3 is a comment citing fe.48 and §0b item 8. It is not a reader.
Fix. In section 9, add four lines:
- `.claude/review-templates/packs/fe-126-p1.md and fe-135-p2.md: not changed, build-time snapshots with no reader or drift lock`
- `rule-lists-table.logic.test.ts: not changed, counts FE rows (unchanged); N2 resolves the new file to surface-136 like Specs 126, 135 and 136`
- `mcbylaws-queue-fe.logic.test.ts: not changed, synthetic temporary register`
- `build-animation-content.logic.test.ts: not changed, a comment cite`

### integration#4 MED: The Standard: line in the file is not in a form card 1's test can read. The file also contradicts itself on whether a card restates M1 to M7.
Evidence. Plan card line 75 (new file line 8): `A McAdopt card's Description carries the line: Standard: docs/specs/02-web-admin/mcadopt-standard.md`. Plan card line 73 (the banner): "Cards name this file and never restate it." Plan card line 134 says the M lines are "(every McAdopt card; each answered met with its evidence, or not applicable with a reason)". Revision 8 line 163 says every card is "registered LATER with the Description line `Standard: ...`, acceptance lines M1-M7".
- A test that looks for a line beginning "Standard:" finds none in this file, because the line has a prose prefix.
- A test that scans for "no second copy" cannot tell a card's M1 to M7 labels from a restated copy.
- The file's own sample line is itself a match, so the test must exempt this file.
Fix. In the file, change line 8 to: "A McAdopt card's Description carries this one line, alone on a line, exactly:" followed by a separate line `Standard: docs/specs/02-web-admin/mcadopt-standard.md`. Add to section 5: "A card carries the ids M1 to M7, each with its answer; it does not copy the text of an M line." Add to the section 15 note for card 1's test: "the test reads the ids M1..M7 and the line `^Standard: <path>$` in Description; the one-copy scan excludes backlog/, docs/reports/ and the file itself." This is what section 15 of the plan already says about excluding backlog/ and docs/reports/. The same exclusion also has to apply to card 4's FE-48 lock, which scans tracked files for the mock markers "ADOPT INTO:" and "WR.R11". Card 4 itself will carry those strings in backlog/, so the lock must skip backlog/ too.

### integration#5 MED: Rule 1 and Rule 7 do not fit several cards as written, and M2 and M3 name conditions that no card defines.
Evidence.
- Plan card line 81, Rule 1: `1. Prove the app against the mock on its seven switches: text size, storeys, lot, lane, phone width, phone height, state (RR-1266).` It is unconditional, while M2 at line 136 is conditional ("once the comparison tool exists"). Card 1 builds that tool; cards 2 to 4 can run before it exists (revision 8 line 186: "ENGINE-1 can run beside 1 to 3"). Card 1, 2 and 3 plans and ENGINE-1 and ENGINE-2 plans cannot "prove the app against the mock", yet M1 says "applies this file whole".
- Plan card line 87, Rule 7: `7. Only built options show; each is turned on by its own switch-on card (RR-1262, RR-1270 item 4).` Revision 8 line 302 gives "278 = o1 and o2", so two options share one card, and line 303 says "Laneway (o6) has no switch-on card, so it stays hidden". GEN-1 (revision 8 line 208) also starts o5, o6 and o8 hidden.
- M3 at plan line 137, "once the per-option completeness view exists": revision 8 names this gate RS-13 (line 169), and RS-13 to RS-15 do not exist in scripts/analysis/report-schema.mjs at head (the gates there go to RS-11). The condition has no name a card can test.
Fix. Make these edits to the file:
- Rule 1: "A card that changes what the report draws proves the app against the mock on its seven switches once ADOPT.COMPARE has folded; before that it says so."
- Rule 7: "An option shows only when a switch-on card adds it to the accepted list; laneway (o6) has no switch-on card and stays hidden."
- M2: "once ADOPT.COMPARE (card 1) has folded".
- M3: "once ADOPT.GEN-1 has landed RS-13, strict (RS-13)".

### integration#6 LOW: M7 ("mock-only text or trial data") can be read against cards 3 and 4. Neither can cleanly answer "met".
Evidence. Plan card line 141, `M7. No mock page file, mock-only text or trial data is in the diff (Spec 126 section 0b item 8).` Revision 8 line 213 has GEN-2 writing a manifest of "about 600 rows, about 75k" built from the signed field table, which comes from the mock. Revision 8 line 226 has ENGINE-1 writing engine-parity.goldens.json, frames equal to the mock's, as an exempt golden. Neither is a page file, but a builder cannot tell from M7 whether field keys or parity frames count as mock-only text or trial data.
Fix. Append to M7: "Field keys in the manifest and engine parity frames are engine or schema data, not mock-only text; mock labels and sample values are." Card 3 and card 4 plans then answer M7 without argument.

### integration#7 NIT: Forward fit, card by card. The ten cards can answer trap 15 and carry M1 to M7 once integration#4 and #5 are made. Only the lines named there fit no card.
Evidence. The card figures come from revision 8 lines 168-177, read against the plan's M lines and trap 15 text at plan card line 147.
- 1 COMPARE: M2 and M3 are conditional, so they read "not applicable" or "met by the build". Its own test is the McAdopt test (revision 8 line 202).
- 2 GEN-1: M2 applies, as it hides o5, o6 and o8, and COMPARE is a dependency. M3 strict is its own RS-13 landing, so it needs the naming in #5.
- 3 GEN-2: M4 applies; the signed field table arrives with this card. M7 needs the clause in #6.
- 4 ENGINE-1 and 5 ENGINE-2: they show no report field, so M4 and the reality-check "if the card shows no field, say so" exit give a clean "not applicable". They need the conditional Rule 1 from #5.
- 6 LOADER, 7 SHELL, 8 OPTION, 9 CONCEPTS: M2 to M5 apply directly. Rules 8 and 9 fit cards 9 and 4 only; the other cards answer "not applicable, this card draws no concept".
- 10 BUILDIT: no "later card" for the integration question except the switch-on cards.
- Switch-on cards 278 to 284 (revision 8 lines 304-308): criteria (f) to (h) match M2 and M3 strict. Rule 7 as rewritten in #5 fits them.
- A non-adoption card answers `15: not applicable, <30 or more characters>`. Trap 15 opens "A McAdopt card applies ...", and knownTrapsError (rule-lists.mjs:247-248) asks only for 30 characters, so "not applicable, this card has no Standard line and carries no McAdopt label" passes.
- The 7.6 list is then full at 15. Revision 8 and the plan say so; a 16th trap means one leaves first.
Fix. None beyond #4, #5 and #6. The plan's own §10 says COMPARE, ENGINE-1/2 and GEN-1 are the cards where the M lines do not fit as written, and #5 confirms it for exactly those lines.

### integration#8 NIT: The new unnumbered file passes the system-map, spec-split and number-based checks. The plan's cites for these are right.
Evidence.
- scripts/generate-system-map.mjs:41-42 `const prefix = prefixMatch ? prefixMatch[1] : '99';`. The status regex at :55-58 reads the blockquote Status first and then `^\*\*Status:\*\*\s*(.+)$`, so `**Status:** ACTIVE` gives one word. The file has no backtick (0 counted in the plan's fenced text), so the fallback scan at :86-93 finds nothing.
- Files sort by name, and 02-web-admin ends at 89_parcel_cost_model_tool.md, so the `m` file lands after :112 as the plan says. The earlier cites of the map (:39, :49, :94 in census and .cursor files) are above the insert and do not shift.
- scripts/analysis/spec-split-check.mjs:480 `const ROLE_BANNER_RE = /^> \*\*Role: ([^.*]+)\.\*\*/;` matches `> **Role: standard.**`. Arm (vii) at :529-552 wants exactly one, and "standard" is in ROLE_VOCAB. src/tests/spec132-handbook-roles.logic.test.ts:191 only checks that the real tree passes this arm.
- The new file is not in the manifest's budgets (68, 69, 122, 123, 124, 131, 134) or generated_size_caps (132, 133), and arm (iii) cites only Specs 119-124, 132 and 133, so none of its Spec 126 or 137 cites match.
- Spec 126 is on role_banner_pending; the dated note at line 79 adds no banner, so that stays true.
- generate-target-files.mjs:330-332 flags a spec with no planned block only if it carries a generated block; the new file carries none.
- src/tests/system-map.infra.test.ts:328 skips unnumbered files, and the test at :295 matches only `### Target Files` style headings, which the file lacks. src/tests/surfaces/spec-paths.infra.test.ts:17 `NUMBERED_RE = /(?:^|\/)(13[56])_[^/]*\.md$/` does not match the new name.
- scripts/analysis/rule-lists.json: the new file resolves to specs-docs (eng-all) and specs-web-admin (surface-136); Spec 137 and the map to queue-records and specs-docs; the test file to tests.
- FE-48 note (Spec 135 line 70): its status cell has 0 "Dated note" matches today, and the note's one match will print "+1 dated note". The handbook prints only "OWED" with the lock, so no new date appears. cite-parse.mjs:80-89 reads the leading OWED and `locksOf` takes backticked `.test.` paths only; the note has no backtick, no "|" and no "OWED:" or "OWED ->". The surface-rule-map.json entry for FE-48 holds id, kind, status, handbook_line and source, with no note count, so the file stays byte-identical.
Fix. None.

Checked and found correct
- Trap 15 line length (306 characters), the `\S+:\d+` source, the item count of 15 and the 1..15 cap. Also the other 7.6 readers: backlog-brief.logic.test.ts (KT1, KT2, KB1, SP5) and backlog-lane.logic.test.ts (ktBlock).
- No pin of the hash anywhere in scripts/src, and the open-card hash census in plan section 13.
- The system-map placement and prefix, arm (vii) banner, the rule-list rows for each Files path, the FE-16 path test, and the FE-48 and Spec 136 line 176 effects.
- The folder line for src/tests/fixtures/surfaces/ (72 files hold only the Spec 126 path with #11a.7) is correct as written. The report-page folder's conclusion is also correct; only its reason is incomplete (#2).
- Spec 126 line 79 is item 8, "Scratch mocks are design inputs only"; no code cites it as :79 except the FE-48 row and Spec 136 line 175, which are text; line 79 is outside the mirror's generated blocks.
- The one-copy command in plan section 5 step 6, `git grep -n "Rules that bind a builder" -- . ':!backlog' ':!docs/reports'`, returns nothing at head. Once the file lands it will return only the new file, because the other copy is in backlog/ (2 hits in the card file).
- The checklist in the file has 33 items by letter count (5+10+6+5+6+1).

UNVERIFIED
- That scripts/audit_all_specs.mjs and scripts/harvest-tests.mjs do not read the new file in a way that fails; I did not read them, and the plan names the same gap.
- scripts/mctest/*, scripts/hooks/pin-tests.mjs and the src/tests/mctest/* tests, which cite Spec 135 or 126: I saw them only in the file list and read none.
- mcbylaws-queue-fe.logic.test.ts beyond line 23, see #3.
- Whether the generators write the outputs the plan predicts: I ran no generator.
- That the pre-commit hook accepts the C1 red-only commit.
- Whether the seat prompts in section 10 of the plan, which differ from section 3 of the file, are what the orchestrator will paste for later cards.
