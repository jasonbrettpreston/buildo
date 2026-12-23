### reality-check#1 MED: Vacant lot gets a pressable Renovate chip that tells the owner to add house details
Where: src/lib/report-projection/counts.ts:10
Quote: so a lot marked vacant reads Renovate 0, locked
What is wrong: For a vacant lot (RR-1327), categoryCounts gives Renovate 0 locked. The plan defines zero as count 0 and not locked (2.4), so the lock wins. That chip is therefore drawn as an ordinary pressable chip with the spoken hint "Add house details to unlock". A vacant lot has no house, so the hint prompts for something that does not exist. A zero Renovate chip with no house is also not what the mock shows, since the mock has no zero or vacant chip. The dimmed, disabled look then occurs only for an unlocked category with 0, for example nb 0. Real data should rarely produce that.
What the plan must say instead: State what a vacant lot shows. Either name this as the accepted RR-1327 reading, with a test on the vacant case that pins the hint, or drop the hint when count is 0 and the lot is vacant. Say plainly that the dimmed zero chip is practically unreachable with real data.

### reality-check#2 MED: A chip press changes nothing on screen in this card
Where: mobile/src/components/surfaces/ReportPageHost.tsx:189
Quote: setUi((u) => REPORT_UI.selectChip(u, option, category))
What is wrong: In the mock a press runs chipOpen and opens the category's first option, and the chips follow the shown option. In this plan a press only sets ui.chip.report, which gives the pressed look. No option list, filter or scroll reads it (task-565 owns the shown option). A user pressing a locked Renovate chip on v21 sees a pressed chip and the six renovation cards still hidden. That reads as a broken control, and a locked 6 explained only to a screen reader is not understood by a sighted user. The row also has no number and no lock, as in the mock, so the lock is invisible.
What the plan must say instead: Say that the pressed look is the only effect until task-565. Either keep the chips non-pressable until then, or open the category's first shown option and show the house-details form for a locked category, as the mock's chipOpen would. Do not call the press a selection that does something.

### reality-check#3 MED: Deleting the six owed entries drops the only record that the side pictures are not loaded
Where: src/lib/report-projection/pictures.ts:116
Quote: export function sideKeyOf(option: string, facts: PictureFacts)
What is wrong: The key claim is true, and sideKeyOf is non-null for o7 and o9 to o13. But each option's view.picture part carries when side_oN, and that flag is true only when a side picture is stored and signed (core.ts, sides). With no picture loaded, the part is simply absent: no placeholder, no word. The owed entries (report-page.json:314-349) were the page table's honest record that these six draw nothing. Plan 2.1 and CONFLICTS item 6 push the gap to task-544 and task-126 AC #17/#18, which are task cards, not data. After the deletion the owed list says nothing of it, and TG3 then pins the remaining 5.
What the plan must say instead: Say in words what the page shows for each of the six while no picture is loaded. The From the side label stays, the picture part is hidden by the side flag, and the Back figures stay pending under task-276. Either retag the six entries to task-544 (reason: picture not in storage), or keep the deletion and name the task-544 card as the sole owner of this state.

### reality-check#4 LOW: An old response with no counts draws no chip row, which differs from the mock, and one bad item hides all three chips
Where: mobile/src/lib/schemas.ts:451
Quote: const ReportCountsLenientSchema = z.unknown().optional().transform
What is wrong: The mock draws the three chips in every state from page texts. The plan (CONFLICTS item 11) draws none when counts is undefined, which is how an older server reads. The lenient schema (:451-455) also reads any single bad item as undefined, so the whole row vanishes silently. The plan records the first as a deliberate override. It does not say that a malformed value gives the same silent no-row result as a missing one.
What the plan must say instead: State that a missing and a malformed counts both draw no row and are the same visible state. Name the old-server case as a known gap against the mock, to close once the server always sends counts.

### reality-check#5 LOW: No fixture reads unlocked, and the renovation fixture reads locked while showing the six cards
Where: src/lib/report-projection/counts.ts:34
Quote: return typeof c.unlock_flag === 'string' && flags?.[c.unlock_flag] !== true;
What is wrong: The renovation fixture hides nothing but sets no house_details_entered flag. Fed to categoryCounts it reads Ren 6 locked, a lock hint over a page that already shows the six renovation cards. The real server sets that flag when the options show. The plan puts counts only in v21 and entered, which is correct. But the lock-lifted case (a hidden renovation option drops out, so ren 5), the vacant case, and the no-counts case then exist only as inline views. A test written on the renovation fixture would pin a state the server cannot produce.
What the plan must say instead: Say that the renovation fixture is not given counts, and why. For the inline unlocked view, pin ren 5 when o7 is hidden.

STATUS: 5 findings (0 CRITICAL, 0 HIGH, 3 MED, 2 LOW, 0 NIT); dropped 4
