### integration#1 HIGH: a T6 pin in report-page.logic.test.ts requires the six VIEW-S entries tagged task-126, and the plan never re-pins it
Where: src/tests/surfaces/report-page.logic.test.ts:2193; Quote: T6: no owed entry tagged task-554; the six B17 entries tagged task-288, the six VIEW-S entries task-126; the view parts placed
What is wrong: `viewProblems` (:2189) fails unless the owed list holds exactly `o7 task-126 ... o13 task-126` for brief VIEW-S. Commit C1 deletes those six entries, so this test goes red.
- The plan re-pins only TG3 (PINNED_OWNERS and the :251 twin), TG4, the gallery pins (:196 and :212), the E-GAP lines and the parcels-lookup-page pins.
- The file is on the Files line, but section 7 (re-pins) and section 5 (numbered tests) never name this T6 pin.
- The planted case at :2198 (a B17 entry tagged task-126) stays valid, so only the VIEW-S arm moves.
What the plan must say instead: add to section 7 and to the C1 test list: "report-page.logic.test.ts T6 (:2179-2200): the VIEW-S arm of `viewProblems` expects `[]` (prior pin: six entries tagged task-126, in a dated comment); the title drops 'the six VIEW-S entries task-126'; the B17 and task-554 arms and both planted cases stay." Add a red-before and green-after line in the plan's test table.

### integration#2 MED: the category selection in ui.chip['report'] and the closeDetail edit are shaped only for this card; task-565 will have to replace them
Where: mobile/src/components/surfaces/ReportPageHost.tsx:71; Quote: closeDetail: (u: ReportUi): ReportUi => ({ ...u, panel: {}, how: {}, chip: {}, blueprint: {} })
What is wrong: in the mock the pressed chip is always the category of the shown option, and a press opens that category's first option through chipOpen (renovation opens 'ren-0' when locked). The task-565 card says it owns that, with the shown option and the frame. After 565 the selected state is derived from the shown option. So these parts of this card die or get reworked then:
- the stored `ui.chip['report']`, which is a second source of truth for the same fact;
- the `closeDetail` edit that keeps `chip.report`;
- the "press selects only" test T17 and the selection assertions in T12, T14 and T15;
- the `selected` rule in `categoryChipsProps`.
Section 13 of the plan names 565 as owner of "one chip always pressed". It does not say that 565 deletes this state, so 565's planner would read it as an existing contract.
What the plan must say instead:
- Mark `ui.chip['report']`, the `closeDetail` keep-rule, T17 and the selection halves of T12, T14 and T15 as "interim, deleted or replaced by task-565 when selected is derived from the shown option".
- Put an explicit hand-over line on the task-565 card: "565 replaces `ui.chip.report` and removes the `closeDetail` exception; the `selected` source moves, the press becomes `chipOpen`".
- Alternatively, choose the smaller interim: keep no selection at all in this card, with none pressed, and draw `aria-selected` only from a prop 565 supplies. That conflicts with AC #13 ("a press selects the category"), so it would need a card edit.

### integration#3 MED: the chip row's mount point and shape are the frame's to redo (task-565), not just its selection
Where: mobile/src/components/surfaces/ReportPageHost.tsx:266; Quote: <Renderer tree={trees.page as SurfaceTree} content={content} data={data} actions={actions} />
What is wrong: the plan mounts the chip row as a third Renderer between `{top}` and this page Renderer. It builds the row as a left-aligned sideways ScrollView with its own class strings (catRow, catChip, catText and the off pair).
- The mock draws the chips inside the frame, under the rail. It centres them as a three-copy loop with a 420 ms slide, and hides and returns them with the loader (v13-hide).
- Task-565 says it owns the frame, the rail and the loop. So 565 must change the mount point, the container (a looped, centred row instead of a ScrollView) and the row builder.
- Only the per-chip Button (word, disabled, dimmed look) and the `counts` reading survive.
- The plan's CONFLICTS item 8 notes the left-aligned versus centred difference. But the plan puts the whole row builder, `categoryChipsProps` with testIDs, `L.catRow`, and tests T12 to T20 on the assumption that the container stays.
What the plan must say instead: split the work into two parts. The chip Button, from counts, is durable (word, disabled, dimmed, hint). The row container and mount are interim and replaced by 565. Say so in section 13 and in the note on 565. Have the tests assert Button props and order rather than the `report-cats` ScrollView and its position in the host tree. Say that 565 inherits the not-in-loading-branch rule (T18) from this card.

### integration#4 MED: no chips golden and a harness view without counts leave 565, 566, 568 and 572 unable to see the chips or the closing numbers in the M2 compare
Where: tests/e2e/report-compare.measure.ts:38; Quote: return { view: tp.view ?? null, lifecycle: tp.lifecycle ?? 'loading', screen: tp.screen, checked: tp.checked, lineElapsedMs: tp.elapsed_ms, content: content() };
What is wrong: the compare harness builds its input only from a props golden's `view`. That view is `pageViewOf` output, and `counts` is added only in lookup-flow.ts:190, so no golden view carries `counts`. The plan admits this in section 8: the harness "never draws" the chips. Rejecting a chips golden (CONFLICTS 12, NOTES 5) therefore leaves the chip row unprovable against the mock for every later card that changes what the report draws.
- Task-565 moves the chips into the frame.
- Task-572's closing draws counts, and task-537 reuses that closing.
- Each of those cards must satisfy M2 once ADOPT.COMPARE has folded.
- Someone has to add counts to the harness or to a props state later, and the plan names no owner. `reportScreens` PAGE_STATES and the capture are owned by this card's Files line today.
What the plan must say instead: either add one props state with `counts` (the undo in NOTES 5, about 16,000 bytes), or add an explicit line to the task-565 and task-572 notes: "the compare harness view has no counts (report-compare.measure.ts:38); this card's M2 run cannot see the chips; the first card that moves the chips or the closing adds counts to `inputOf` or a props golden". Keep a pointer in section 13 so M2 does not read as covered for the chip row.

### integration#5 LOW: the eight-row `loader` list is a third copy of the loader's option table and is sized to the engine's eight models, not to the report's thirteen options
Where: mobile/src/components/surfaces/ReportBinding.tsx:1172; Quote: const STORY_OPTION_IDS = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'] as const;
What is wrong: the new `loader` rows `{key, option}` sit beside BUILD_OPTION_KEYS (buildAnimation.ts) and the engine's model rows. Test T1 pins only the equality with BUILD_OPTION_KEYS. The task-568 card notes that the engine's eight rows against the report's 13 options is its gap, so 568 or 572 may need to change the table's length or shape.
What the plan must say instead:
- State that `loader` is the loader slots' table, with the engine's `MODEL_ROWS` as the second, pinned counterpart.
- Add to T1 the same equality against the engine's model rows.
- Note that 568 (or 572) re-pins the length when o9 to o13 gain engine models. The addition costs nothing now and removes a silent drift between the three lists.

### integration#6 NIT: the TG3 cites in the plan have drifted from the tree
Where: src/tests/surfaces/report-page.logic.test.ts:233; Quote: const PINNED_OWNERS = ['task-126', 'task-135', 'task-262', 'task-276', 'task-277', 'task-288'];
What is wrong: the plan cites PINNED_OWNERS at :240 with the TG3 describe at :242-290. In the tree they are at :233 and :235. The TG4 PINNED object (:358) and the twins at :251 and :373 match. The plan's section 0 says every cite was re-read.
What the plan must say instead: correct the TG3 cites to :233 and :235, and have the lane re-read all cites on the folded tree, as trap 4 already requires.

## Answers to the three forward questions
- **Chip row, class strings and tests.** Items 2 and 3 above are the rework. The Button, the counts reading, the zero look and the hint survive. The selection state, the closeDetail exception, the row container and the mount point do not.
- **Does task-572 own the lock?** Yes. The 572 description (item 4 and the matching acceptance line) draws the three numbers and the Locked and Unlocked marks in the closing row, and task-537 reuses it by a parameter. The mock draws no lock on the chip (catChip is the word only). The plan's choice of no icon and a spoken hint is consistent with 572. The wording of this card's Description item 2 and AC #13 ("word and lock") and AC #7 (Icon Lock) still reads as a lock on the chip, so those lines need a dated note saying the lock is carried as the pressable state plus the hint (CONFLICTS 1). I have not cited this as a finding because it is card text, not a repo file.
- **A chips golden.** A later card will need one, or a harness change. See item 4.

## Backward check results
I grepped these names across mobile, src, scripts, tests and docs:
- STORY_CONTENT_KEYS, storyWordsOf, storyRowsOf, SCREEN_CONTENT_KEYS, STORY_OPTION_KEYS and STORY_OPTION_IDS appear only in ReportBinding.tsx, ReportPageHost.tsx, reportPage.behaviour and reportChecked.behaviour, all on the Files line.
- closeDetail, ui.chip and REPORT_UI appear in the two source files, reportPage.behaviour, reportScreens.golden, report-gallery:170 and report-favourite:69. All of these are on the Files line or named not-changed.
- The option-literal-scan baseline entry exists at :55.
- The TG4 owed count is 38 and the per-section PINNED object matches the plan's 32 arithmetic.
- No snapshot files exist under mobile.
- The plan adds no new test file, so 00_system_map.md and the spec test lists do not move. Spec 136 and surface-rule-map.json do not move because no register row changes.
- parcel-lookup-gate.infra.test.ts reads the page_v21 response_fixture only for page null versus not-null. report-failure.logic.test.ts reads the real slice. engineParity reads one content key. Spot-checked, those three are fine.
- The report-fixtures capture excludes report-page.json from its fingerprint (report-checks.mjs FP_FILES), as the plan says.

STATUS: 6 findings (0 CRITICAL, 1 HIGH, 3 MED, 1 LOW, 1 NIT); dropped 3
