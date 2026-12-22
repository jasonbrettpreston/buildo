Seat: integration
Head: 410d10e3373657205a79376e488cb2c8433f48e3
Plan: task-561 at 410d10e3373657205a79376e488cb2c8433f48e3 (PLAN-561-v1)

Method: Read-only. I read the plan whole, the CONFLICTS part of the handback, the A4 ruling, the standard's section 3, and the task-561 and task-563 to task-569 cards on the board. I read the cited code and tests at the head. The plan was read at 8c0654b79. `git diff 8c0654b79 410d10e33` touches only the task-561 card file, so its cites hold. I did not open the mock page or any task-564 to task-568 plan. For task-563 I read its card Files line, its PLAN-563-v1 handback, and the worktree's changes since its base 8d37411d6 (`git diff --name-only`). I did not run any test. Checks that came out clean:
- No test counts the gates `report-schema` returns or pins the schema page's gate table. The only pins are the gap-table row count 213 at src/tests/report-schema.logic.test.ts:339-340 and the 13-line `--dry-report` count at :511. Neither moves.
- scripts/surfaces/report-checks.mjs:22-28 (`FP_FILES`) names five files, none new.
- emit-mobile-surfaces.mjs:86, screen-checks.mjs:64, auth-class-parity.infra.test.ts:30 and surface-goldens.ts:29 all skip `_schema`.
- scripts/hooks/pin-tests.mjs:34 covers `scripts/surfaces/` by prefix.
- The mcfront-proof COPY list (mcfront-proof.infra.test.ts:49-58) copies `scripts/surfaces`, `report-schema.mjs` and the schema page, and leaves out `docs/reports/lanes`. That matches the plan.
- Spec 136's fe.34 status line is at :134 and reads "+2 dated notes". Spec 135's FE-34 row is at :56, and its status cell already has two dated notes (2026-12-01 and 2026-12-07).

### integration#1 HIGH: the manifest has no legal row for what task-565, task-567 and task-568 must add, so each would rework it
The manifest says a mock_only row "never satisfies a binding" and tells the adopting card to "name the real page-text key" (A4 notes owed to 565, 567 and 568). The plan's shape rules allow three statuses. A table row's key must be shown in the signed table (5.1, and the two-way closure test in 5.3). A legacy row cannot grow (legacy_max). A mock_only row is refused. A real new page-text key, for example the Build chip word, a heart or concept-window word, or the shell frame word that replaces v32.build, therefore has no allowed row. The planner measured that none of the 81 mock-only keys is in page-text.json, so every adoption of one hits this. The card text for task-568 item 4 says the chip word is "a page-text key chosen by one data value". The cards will either relax RS-14 or widen the row shape, which is the rework this card should prevent. The plan does not say which transition is meant: (a) the adopting card names the page-text key exactly as the mock key, and the row flips mock_only to table; or (b) the real key gets a table row whose source names the mock key.
Change asked: Add to 5.1 and to the notes owed to task-565, task-567 and task-568 one stated transition. For (a), say the mock_only row is replaced by a table row with the same key, and RS-14 and the closure test stay as written. For (b), say the table-row closure checks the source's table row, not the key, and the closure test accepts that. Add a red case to 5.3 that the chosen path is green and any other new key is refused.

### integration#2 MED: lot_size and lot_details legacy rows are owned by task-564, but the option card draws them
Section 5.1 gives lot_size and lot_details legacy rows to task-564. The task-564 Description (loader, STORY_OPTION_KEYS and STORY_OPTION_IDS moved to data, proof-slices repoint) has no lot item. The adoption plan puts "lot details at the foot" of every option in ADOPT.OPTION (PLAN-PHONE-ADOPTION-revision8-planner-handback.txt:175; revision6:250, "Shown in every option, at the foot"), and that is task-566, "one option component carrying the standard elements". With the wrong owner, task-564 would carry rows it cannot clear. Task-566 would find its element rows listed under another card.
Change asked: In 5.1 set the owner of lot_size and lot_details legacy rows to task-566, or state the reason for task-564. Fix the note owed to task-564 so it no longer implies it holds lot rows.

### integration#3 MED: section 4 omits readers of `scripts/surfaces/_schema/`, and one stated reason is wrong
- src/tests/surfaces/surface-validate.logic.test.ts:413-420 reads every `*.json` in `_schema` and hashes each one. It runs the real `surface-validate --check` on the real tree from two working directories and asserts the hashes are unchanged. Section 4 names this file but gives only :23, :52 and :147 (stubs). So "stubs ... never runs the real gate" is wrong for this file. The manifest will be hashed, and the real `report-schema --check` (with RS-14) runs inside it. It stays green, but section 4 should say so.
- src/tests/surfaces/report-generator.logic.test.ts:39, report-generator-fields.logic.test.ts:43, report-generator-building-type-list.logic.test.ts:43 and report-generated-only.infra.test.ts:46 each `cpSync` the whole `_schema` folder into a temp tree. None is named in section 4. I found no `report-schema` run inside those temp copies (only fields:235 runs `--check`, on ROOT), so the manifest copy is harmless. They are still folder-copying readers the standing rule asks to be named.
- scripts/analysis/backlog-fold.mjs:118-131 lists `_schema` outputs for the report family. The manifest is not a `report-schema` output, so no change. Section 4 does not name this either.
Change asked: In section 4 add these five tests and backlog-fold.mjs as "not changed", with the reasons above. Correct the surface-validate.logic.test.ts line to include :413.

### integration#4 MED: the only file shared with task-563 is the standard, and C2 needs a firm order
Task-563's Files line holds mcadopt-standard.md and 00_system_map.md. It does not hold Spec 135, Spec 136, report-schema.mjs or the schema page. Its worktree's changes since base 8d37411d6 are mobile files, prereg, panel and evidence, with no docs/specs file. Its plan says Spec 135 and 136 left its line (PLAN-563-v1.handback.txt:83), and it adds one dated note on the standard's section 1 (:269). The engine port record is task-563's only. So only the standard can conflict. Task-563 appends to the section 1 paragraph (standard line 11). Task-561 adds one new line after rule 7 in section 2 (line 20). These are separate hunks, so a textual conflict is unlikely if task-561 anchors on the rule 7 text. Task-561's 136 regeneration touches no task-563 file. Task-563 is RUNNING at C3 and ahead. Task-561 C0 and C1 touch none of its files.
Change asked: Replace "after task-563 folds, or after a re-read of the standard at launch" in C2 and CONFLICTS 2 with one order: C0 and C1 may land any time; C2 lands after task-563 folds, rebased, and re-reads the standard first. Anchor the insert on the text of rule 7, not a line number. The planner can cite the standard by line once task-563 has folded.

### integration#5 MED: mock_only owners are not checked, and the shell keys (CONFLICTS 4) leave task-565 unguarded or mis-noted
Section 5.2's shape check requires a task-564 to task-568 owner only for legacy rows. For mock_only rows the owner is "the adopting card" with no check, though the A4 notes name 565 (shell), 567 and 568 (concept-window words) and 566 (`ad.opens_advertiser_s_site`). The five shell.* keys and report.add, report.inside and report.m are in group other and have no element, so under 5.1 they get no rows. Task-565's owed note says "the five shell keys are mock_only rows". Under CONFLICTS 4(b) the closed element set breaks. Under 4(a) task-565's draw of the shell is not under RS-14 at all. The plan leaves this open.
Change asked: In 5.2 require every mock_only row's owner to be one of task-564 to task-568, with a red case. Ask the grounder for 4(a), which keeps the shape, and rewrite the task-565 note to say the shell keys have no manifest rows and are owed in the non-element bindings (the 87 bindings the plan leaves to tasks 564 and 565), not as mock_only rows.

### integration#6 LOW: a row cannot say whether its key is a content key, a field or an ad position
The row's closed fields are element, key, status, source and owner. A content key, a declaration field path and an ad position share the `key` column. Only legacy rows' `source` prefix (`page-text:` or `decl:`) shows which. For table rows the source names a table row. A content binding and a field binding with the same string would satisfy each other. Later cards re-key rows and cannot tell what kind a row was.
Change asked: Add a closed `kind` field (content, field or position), or state in 5.1 that RS-14 matches on the kind taken from the source prefix and that table rows carry one in the source text. Add a red case.

### integration#7 LOW: parts shaped only for this card, which section 10's forward answer does not list
Section 10 names one such part, the absent-table PASS owed to task-278. Also shaped only for this card:
- the above-versus-side rule for unbound keys ("side if it holds side");
- the three label-data group assignments (bubble and chips to title, blueprints to concepts), which are builder rules and are not in the signed table;
- the throwaway builder, which later cards cannot re-run without overwriting hand-edited legacy rows, owners and legacy_max, though section 11 allows a re-pin only "by the same builder";
- the lanes glob `docs/reports/lanes/*/*/FIELD-TABLE-v34.md`, which is tied to one table name and one lane folder. A later mock round (v35) needs a new name or a pin move.
The plan treats these as final.
Change asked: In section 10, name these four as card-only. In 5.1 and section 11, say what happens to hand-edited rows on a re-pin (the builder keeps existing owners and legacy_max, or a re-pin is by hand), and state the table-name rule for the next mock round.

### integration#8 NIT: the plan header's board head is stale
The plan says "Board head read: 8c0654b79" while the head is 410d10e33. The diff is the card file only, so no cite moves.
Change asked: Update the header line to 410d10e33, or add "no change to any cited file since 8c0654b79".

Forward fit that holds: legacy rows owned by 564 to 568 and shrink-only fit the cards' deletes and re-keys. The ad rows (ad_position_1 to ad_position_4 plus sponsored_label and ad.opens_advertiser_s_site, with no v33.ad.* rows) match task-566's description and RR-1287. The three statuses are enough except for the gap in finding 1.

STATUS: complete