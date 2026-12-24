Seat-Regression-J3, intent preservation for task-578, board head a25bb4ca3. All code facts below were read from the working tree and git history. "P:n" is a line of the card file under backlog/tasks. I took the card text from `backlog task view --plain`, and its line numbers differ from the card file, so I mapped each cite to the card file. I wrote no files and ran no tests.

### regression#1 HIGH: "Resets on a lot change" has no key to reset on, and the task-565 lesson about a reset keyed on view identity is not carried over
Why it was there: task-565 review regression#6 was fixed so that a reset keyed on view identity would not close the open section when pictures are re-signed. The fix was to key the reset on the parcel id and to assert that the shown option persists across a re-render.
Today the shown option is a pure value: useReportShell computes it from the view, so it cannot go stale or reset by accident. The plan turns it into host state (P:209, P:322). The host has no lot identity: it takes no parcel prop, and the route that mounts it is declared "not changed" (P:456). The only reset signal the host has is view going null, and the options sheet used exactly that. A cached lot B can arrive without a null in between, so the last option shown, and its category chip, would carry over to the new lot whenever that lot also has the option. The plan's fallback only covers an option that is absent. A reset keyed on view identity would instead break on every picture re-sign, because the host rebuilds the view object each time.
Evidence:
docs/reports/reviews/task-565/GROUNDER-PLAN-4.md:146 "key the reset on parcel id, give the card a constant key and height from the first draw"
mobile/src/components/surfaces/ReportPageHost.tsx:159 "export function ReportPageHost({ view, lifecycle, content, onRetry, onBack, wall, screen"
mobile/src/components/surfaces/ReportPageHost.tsx:296 "React.useEffect(() => { if (view === null) setOptionsOpen(false); }, [view]);"
mobile/src/hooks/useReportShell.ts:94 "const shownOption = useMemo(() => shownOptionOf(view), [view]);"
mobile/src/components/surfaces/ReportPageHost.tsx:222 "React.useEffect(() => { setCostNoteOpen(false); }, [shell.shownOption]);"
Change the plan to:
- In P3, name the reset key: a lot id passed to the host as a new prop.
- Add the route file `mobile/app/(app)/parcel-tool/[parcelId].tsx` to the Files line and remove it from the not-changed readers list (P:456).
- Add three tests to P3:
  - Lot A to lot B with no null view in between resets the shown option.
  - Re-signing the same lot's pictures, which gives a new view object, keeps the shown option, the category chip and the card.
  - A null view while the same lot reloads keeps the shown option.
- State how useReportShell receives the host's value. Its bubble, category, picture card and card height all key off shell.shownOption. So does the cost-note close on option change at ReportPageHost.tsx:222, which task-565 C5 added and which must stay.

### regression#2 MED: The failed-list-read heart note is drawn only on the first option section, which a one-option page may not draw
Why it was there: the task-484 review round 1 fix "the unloaded line once" made a failed Tracked Lots read draw the heart.unloaded line on the first option section only. The old page drew every option, so the line always appeared once. P7 draws one option at a time, but heartOf still compares against the first option section and the plan does not mention it. A user on any shown option other than the first sees no heart and no explanation.
Evidence:
mobile/src/components/surfaces/ReportBinding.tsx:1060 "const firstOption = view.sections.find((s) => s.kind === 'option')?.id;"
mobile/src/components/surfaces/ReportBinding.tsx:1061 "heart !== null && heart.unloaded && s.id !== firstOption ? null : heart"
mobile/src/components/surfaces/ReportBinding.tsx:421 "if (heart === null || heart.unloaded) return [];"
Commit 37a98fa65: fix(135_mcfrontend_decisions_register): task-484 review round 1 fixes: footer date form, Option 3 favourite fallback, the unloaded line once, test and note edits
Change the plan to:
- In P7, key heartOf to the shown option instead of the first option section.
- Add a test: with heart.unloaded and the shown option set to o4, the heart.unloaded line is drawn once and no other option draws it.

### regression#3 MED: The vacant-lot guard on the Renovate chip is dropped silently under E2
Why it was there: task-564 grounder rulings D3 and D1 made a zero-count chip dimmed and disabled, and zero wins over locked. The reason given: "a pressable chip that tells the owner to add house details to a lot with no house".
The same review ruled the locked chip's spoken hint (house.form_h) and the visible lock icon "durable", to be inherited by task-565. T13 to T16 pin all of this.
E2 puts "counts, lock and dim" behind one setting that is off by default (P:242). It cites RR-1356 and RR-1357 item 4, which speak of plain mock words. Neither speaks of enabling a press that the guard disabled. With the setting off:
- A vacant lot's Renovate chip is pressable.
- A press goes to ren-0, the house-details question, on a lot with no house.
- Screen-reader users lose the lock hint.
- The loader's closing still draws a lock with lockReason house.form_h (ReportPageHost.tsx:357), so the closing and the chips disagree about Renovate.
P:77 (#17) covers a category whose options are all hidden by showing "the chip row empty". It does not say whether the chip itself is pressable.
Evidence:
docs/reports/reviews/task-564/GROUNDER-PLAN-3.md:73 "a pressable chip that tells the owner to add house details to a lot with no house"
mobile/__tests__/reportPage.behaviour.test.tsx:1508 "the Button props, the counts reading, the zero look, the hint and the icon are"
mobile/__tests__/reportPage.behaviour.test.tsx:1566 "T15 a vacant lot reads Renovate 0, locked: zero wins over locked"
mobile/src/components/surfaces/ReportBinding.tsx:1474 "accessibilityHint: { content: 'house.form_h' }"
Change the plan to:
- Keep the zero rule, "a chip whose category has no drawn option is disabled and does not open", outside the setting. Alternatively, write a ruling quote that names it as dropped, with its undo.
- Keep an accessible name for the Renovate lock state, or rule it dropped.
- Name what happens to tests T13 to T17 (reportPage.behaviour.test.tsx:1544 to 1590). Rewrite them to the new press, and keep T15's vacant-lot case.
- Add the vacant-lot case to P4's tests.

### regression#4 MED: Nothing guarantees that every option the page draws can be reached by a press
Why it was there: the old page and sheet listed every drawn option, so none could vanish. The sheet test pins "seven rows whose texts equal the summary", and the thirteen-options test pins the same for the renovation page. P7 draws only the shown option. Gate RS-17 (P:300) checks that each rail target names an existing section. It does not check the converse, that each non-hidden option section is some chip's or toggle's target. A page-table option with no press path would become invisible on the phone. The E3 Coming soon chips and the #17 hiding make this likelier.
Evidence:
mobile/__tests__/reportPage.behaviour.test.tsx:702 "the press opens the sheet with the seven rows whose texts equal the summary"
mobile/__tests__/reportPage.behaviour.test.tsx:1268 "the thirteen options are listed in the options sheet"
Change the plan to:
- Add to P1 and RS-17 the converse gate: every option section not hidden by the ready list is the target of exactly one category press or toggle.
- Add a P7 test that walks the press paths from option 1, Rental and Renovate at lane 0 and 1 and reaches every drawn section on the v21 and renovation fixtures.

### regression#5 MED: Several guards are deleted or rewritten without naming the test or what it guarded
P7 says only "The glance and the options sheet are absent" (P:367). Each test below is on the Files line (reportPage.behaviour, reportShell.behaviour, reportScreens.golden), but none is named in the plan. Each one guarded something that outlives the sheet.
- reportShell.behaviour.test.tsx:517 "T-U2 Android Back closes the settings sheet first, ahead of the options sheet". It guards the Back order: settings before the later layers, and a closed state means no listener. This is the only test that proves settings close ahead of another sheet. The task-565 regression#7 fold added the zero-listener cases (GROUNDER-PLAN-4.md:147). nav-audit #62 already covers the lot-size sheet's Back, so T-U2 must be rewritten with the lot-size sheet as the later layer.
- reportPage.behaviour.test.tsx:732 "Android Back: closed, no listener; open, one listener that closes it and is consumed". Its detail-sheet half must be kept, retargeted to the lot-size sheet.
- reportPage.behaviour.test.tsx:759 "a null view clears the flag: the sheet does not come back when the page is drawn again". Its intent moves to regression#1's reset tests.
- reportPage.behaviour.test.tsx:817 "the detail, lot-size and options sheets each draw the report-scrim backdrop at opacity 1". The shared-scrim guard, with its planted default backdrop, must keep running on the two remaining sheets.
- reportPage.behaviour.test.tsx:829 "the Add lot size sheet has radius 24 on top and the deep shadow; the detail and options sheets do not". Same: keep the lot-size half.
- reportPage.behaviour.test.tsx:925 "a failed load removes the Image, its caption chip and its glance tile picture; the others stay". This guards the task-485 rule that one failed picture never drops another. After P7, o1 and o2 are no longer drawn together, so the "the others stay" witness is lost.
- reportPage.behaviour.test.tsx:935 "every glance item has a 56 px tile (the loading cover class) and every options sheet row a 72 x 52 tile". The tile and Image guards go with the tiles. The failed-picture path for the shown option's picture card must remain.
- reportPage.behaviour.test.tsx:775 "the empty summary (no drawn option) has no options tree and no Button in the bar". Keep it as "no address pill button on any state screen".
- reportScreens.golden.test.ts:547 "UNSHOWN.summary lists lot.heading, lot.label, lot.value and lot.all". See regression#7.
- reportScreens.golden.test.ts:550 "every page state builds an options tree whose refs resolve, and the page tree places no box part"; :624 "glance: three across on the page (31.5 %), no box"; :874 "the glance and the options sheet list thirteen items; the six items carry no label". Delete only the options-tree and glance halves, and keep the "page tree places no box part" half.
- The category chip testIDs are report-cat-<category>, and tests T13, T14 and T15 call getByTestId on them. Three copies in the loop will duplicate those ids and make the queries throw. The plan does not say how testIDs differ per copy.
Change the plan to: add to P7's and P4's tests-first lists a table of these tests, each marked "kept", "retargeted to X" or "deleted, the guard is moved to Y". Fix each copy's testID scheme in P4 (for example, only the middle copy carries the testID).

### regression#6 HIGH: Deleting summaryItems leaves the summary parts unplaced, and the binding throws on an unplaced part
Why it was there: the binding throws for any part of a section that is neither placed nor in UNSHOWN, so that "a part is never dropped silently". The summary case places the item.* parts through summaryItems and the "heading" part through the glance heading. optionsBody and the summary case both mark list.heading and close. P7 deletes summaryItems, optionsBody and the glance classes (P:373). It never says what the summary section does afterwards.
- If the section still goes through section(), done() throws "part summary.N.item.label ... is not placed" on every real page.
- If the section is skipped before section(), the cover loses the heading and the plan should say so.
UNSHOWN.summary and its golden pin (golden:547) change either way. Two other readers need the summary parts, so the data must stay: storyRowsOf reads item.value and item.unit for the loader's closing counts, and shownOptionOf reads the summary order.
Evidence:
mobile/src/components/surfaces/ReportBinding.tsx:198 "const skip = UNSHOWN[s.kind] ?? [];"
mobile/src/components/surfaces/ReportBinding.tsx:108 "export const UNSHOWN: Record<string, { role: string; whenPending: boolean }[]> = {"
mobile/src/components/surfaces/ReportBinding.tsx:101 "const COVER_KINDS = ['title', 'address', 'summary'];"
Change the plan to:
- In P7, say which of the two applies: skip the summary section at the loop, or add its item.*, heading, list.heading and close roles to UNSHOWN.summary.
- Re-pin golden:547 to match.
- Keep the summary data for storyRowsOf and shownOptionOf, with a test that the loader closing counts are unchanged.
- Remove the thumb helper and the sheet-row classes (sheetRow, sheetThumb, sheetText, summary*) along with the glance classes. P7 names only the glance classes.

### regression#7 MED: The glance deletion is not named by the card's acceptance, and no register note records the phone leaving FE-41
Why it was there: the glance (task-532, B5) and the sheet (task-521) both draw the summary, which carries one tile per option: the 56 px picture tile (task-485), the headline size, and "listed with the existing not-evaluated text and no size" for a not-evaluated option. Acceptance #20 names "the scrolling list and the options sheet from the address". The card's Why and What lines name the options sheet only. The glance appears only in P7 and E13 (P:253), which is labelled "as ruled", but no ruling is quoted for it.
FE-41 says the summary "shows at the top on every target". Plan C1 adds spec notes in 126, 90, 98 and 99 and the FE-45 note, and none for FE-41.
Evidence:
docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:63 "It shows at the top on every target; the wide-web rail is NOT in this row."
Commit 0155135a5: feat(126_maxbld_surface_standard): task-521 the summary section: the This lot box on wide web and the phone options sheet (MF-126)
mobile/__tests__/reportScreens.golden.test.ts:624 "glance: three across on the page (31.5 %), no box"
Change the plan to:
- Quote the ruling that removes the glance, or mark E13's glance half as a planner default with the undo.
- Add a dated FE-41 note in C1 saying the phone no longer draws the summary glance, and keep the web statement.
- Say what the cover shows without the glance, or move it to the task-579 list at P:386.

### regression#8 MED: P:209 names the task-520 selectChip reducer as "the one press path", which conflicts with the shown option being host state
selectChip stores into ui.chip, and closeDetail clears the whole ui.chip, including the category chip stored under CATEGORY_CHIP. The existing chipSelected and T17 are marked "interim until task-565". Plan #8 says the pressed chip follows the shown option, "not the last tap". If the press still goes through selectChip, then closing any See details sheet resets the stored category (closeDetail wipes it). That is harmless only if nothing reads the stored value any more, and the plan does not say so.
Evidence:
mobile/src/components/surfaces/ReportPageHost.tsx:89 "closeDetail: (u: ReportUi): ReportUi => ({ ...u, panel: {}, how: {}, chip: {}, blueprint: {} }),"
mobile/src/components/surfaces/ReportBinding.tsx:1454 "const stored = ui.chip?.[CATEGORY_CHIP];"
mobile/__tests__/reportPage.behaviour.test.tsx:1583 "T17 interim, the press selects only: chipSelected defaults to the first chip with"
Change the plan to:
- State that the category press sets the host's shown option only and never writes ui.chip.
- Delete chipSelected and T17, or keep them for the By-laws chips only.
- Add a test: closing a detail sheet does not move the shown option or the pressed chip.

### regression#9 MED: Chip words come from the server's counts by array index, and the plan reorders to CAT_ORDER
The chip word is drawn as counts.<i>.word, by the server's array position. Plan #8 fixes the order as New Build, Renovate Existing, Rental Build, and "plain mock words" under E2 makes the words static. The plan does not say whether the words come from counts[i] or from content keys. P2's new key list has no category words. If counts[i].word is kept while the order comes from CAT_ORDER, a different server order labels the wrong chip. T16 "no counts, no chip row" also hangs on this.
Evidence:
mobile/src/components/surfaces/ReportBinding.tsx:1477 "zero ? L.catTextOff : on ? L.catTextOn : L.catText"
mobile/__tests__/reportPage.behaviour.test.tsx:1573 "T16 no counts, no chip row: counts absent, counts [] and a parsed response with"
Change the plan to:
- State the word source: a content key per category, or counts looked up by category and never by index.
- State T16's fate.
- Add a test with counts in a shuffled order.

### regression#10 LOW: backProps takes options as a positional boolean, and the plan does not say what happens to the parameter
backProps(title, track, options, skip, gear) forwards to barProps. The golden tests call it positionally, for example with true, null, false, true for the skip pill. If P7 removes the third parameter, those calls shift silently: skip becomes gear, both booleans, and TypeScript does not object. If P7 keeps it, a dead parameter remains. The host call at ReportPageHost.tsx:313 passes Boolean(trees?.options), and reportProps().options goes away with the sheet.
Evidence:
mobile/src/components/surfaces/ReportBinding.tsx:1335 "backProps(title = false, track: TrackState | null = null, options = false"
mobile/__tests__/reportScreens.golden.test.ts:323 "expect(['back+skip', reportLayoutProblems(backProps(true, null, false, true))"
Change the plan to: in P7, say the parameter is removed, and re-point every positional caller (the host and goldens at golden:309 to 324 and 656) with a test that skip and gear still land on their own props. Also list the Back effect's early return and dependency list (ReportPageHost.tsx:283 and :286), which names optionsOpen, among the host edits.

### regression#11 LOW: The cited "wrapper that throws the event away" at SurfaceRenderer.tsx:238-241 is the code P7 deletes, and the other-screen cover is not tested
P:134 cites SurfaceRenderer.tsx:238-241 as the wrapper, but those lines are the open_options and close_options cases that P7 removes. The wrapper's behaviour is real: most cases return a function that ignores its arguments. An arg-carrying case already exists for house_footprint. Seven screens render through SurfaceRenderer. Adding onScroll and onLayout to the shared ACTION_PROPS set is safe today, because no tree passes them. The name guard means a host without the action throws.
Evidence:
mobile/src/components/surfaces/SurfaceRenderer.tsx:239 "return () => act.open_options();"
mobile/src/components/surfaces/SurfaceRenderer.tsx:248 "return (text) => act.house_footprint?.(String(text));"
mobile/src/components/surfaces/SurfaceRenderer.tsx:267 "const ACTION_PROPS = new Set(['onPress', 'onChangeText', 'onSubmitEditing', 'onError']);"
Change the plan to:
- Fix the P:134 cite to the line of the case it extends, for example the house_footprint case as the precedent.
- Make the new action optional, in the `act.x?.()` form like heart and skip.
- Add smoke tests in surfaceRenderer.smoke.test.tsx:
  - A host lacking the action throws "unknown action".
  - An existing tree is byte-identical.
  - The offset reaches the host as a plain number.

### regression#12 LOW: Heart and pill re-pins after the task-565 C9 fix are not named
Why it was there: task-565 C9 made the miss and error screens keep the lot heart, with the pill padded 14 left and 6 right and the heart pulled in by 16. Those pins are re-pinned in the tests T-N2 and T-H5d, and the class is pinned as barPill: 'h-[48px] min-w-0 flex-1 ... pl-[14px] pr-[6px]'. #27 "centred together" changes the pill's content on the page screen. State screens share barProps.
Evidence:
Commit 10e853042: fix(126_maxbld_surface_standard): MF-153 C9, the state screens' bar keeps the lot heart, one-line heading and note, the harness pairs the column (task-565)
mobile/src/constants/reportPage.ts:111 "barPill: 'h-[48px] min-w-0 flex-1 flex-row items-center justify-center gap-[4px]"
Change the plan to: in P7's tests, say the state screens' pill keeps its C9 form, or name the re-pin of T-N2 and T-H5d with the mock lines.

### regression#13 LOW: The screen-reader path of the removed sheet has no stated replacement
The sheet gave a screen-reader user one list of every option under the "Show all options" hint, with a heading and a 44 px Close. The old tests pin the hint and the 44 px size (reportPage.behaviour.test.tsx:767 "375 px: the title Text keeps numberOfLines 1 inside the button"). The plan's accessibility items are copies 1 and 3 aria-hidden (E9) and the full-title label on the Renovate chips (P:78 and #13). The category chips, the rail toggles and the page-change announcement have no stated accessible name or state.
Change the plan to: add to P4 and P5 tests that:
- Each chip and toggle carries an accessible name and a selected or disabled state.
- The aria-hidden copies are skipped.
- A page change leaves the pressed chip's accessibility focus in place.
- The shown option's title is a heading.
I checked none of this against a screen reader.

regression: 13 findings

UNVERIFIED:
- I did not read the mock (v34), the scratch lane files, or the RR records (RR-1356, RR-1357, RR-1381, RR-1385). So I cannot say whether a ruling covers the glance (regression#7), the zero-chip guard (regression#3), or the Coming soon chips beyond the card's own quotes.
- I did not check the "OS.1 Phone options sheet" gap and owed rows, or the generated registry tables, for stale statements after the sheet goes.
- I did not check whether a Back or Escape step for the shown option is implied by the mock's panel (ruled to task-585).
- I did not run a screen reader, so regression#13 is by reading only.
- The task-565 regression#7 fold says to clear the cost note and settings on a null view and parcel change. I did not find that clear in the current host. It may not have landed, and I did not check it further.