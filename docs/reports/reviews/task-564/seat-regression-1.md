### regression#1 MED: The proof-slices repoint turns a "not built" row onto a card that already built the page

Where: /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/proof-slices.json:14; Quote: Load-failure page when a lot's report or See details fails to load

What is wrong:
- The row is "notbuilt, blockedBy task-317". task-317 is now DROPPED (card file status), so the old pointer protected nothing live. It was an open owner, and the DONE-blocker lock in src/tests/proof-slice.logic.test.ts:46-53 flips the row when the owner closes.
- The plan points it at task-267, which is BUILT. The task-267 card (line 561) says LOAD.4 landed with LOAD.2. src/tests/surfaces/report-failure.logic.test.ts exists, so the failure page is built.
- The row would keep reporting a built page as "not built", blocked by a finished card. The lock cannot flip it, because it only trips on the exact status DONE and these cards end BUILT.
- T22 then pins that false state: `blockedBy equals ['task-267']`.
- The scope ruling (A4-SCOPE-RULING.txt:76) itself says the better truth is a suite row naming report-failure.logic.test.ts. The plan chose repoint-only and listed the suite row as a NOTES undo.

What the plan must say instead:
- Make the row a suite row naming src/tests/surfaces/report-failure.logic.test.ts (the plan's own NOTE 8 undo), with a dated note giving the prior pointer task-317 (DROPPED).
- If repoint-only stays, the plan must state that the row is knowingly false and give the reason.
- T22 must not pin `['task-267']` as truth.

### regression#2 MED: Deleting the six VIEW-S owed entries drops the only record that the renovation side pictures draw nothing, and the named owner does not cover them

Where: /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/report-gallery.logic.test.ts:189; Quote: task-126 (no renovation side key yet). Prior pin: view.picture

What is wrong:
- The keys are closed. report-images.json:340-399 has six `side` keys with pick fixed, and sideKeyOf returns them through keyIn. Deleting the key gap is therefore allowed, and the earlier closures (task-556 R+24, task-525 C7) did the same.
- The owed `why` text, though, says the part "draws nothing until task-126 adds the key". After the key exists, the part still draws nothing, because no renovation side image is stored.
- The plan (CONFLICTS item 6) says the pictures are owed to task-544's load. task-544's card never mentions renovation (0 matches). Its AC 5 and task-126's AC #18 walk cover Options 1 and 2 only.
- So after the deletion no owed row, card or test names the renovation side pictures. The test's own rule at report-page.logic.test.ts:212 forbids dropping a tag with no next owner or ruling.

What the plan must say instead:
- Name the real owner for the six renovation side image files and their load, with a dated note on that card (for example, add o7 and o9-o13 side pictures to task-544's walk).
- Or retag the six entries to that owner or to NO TASK with the ruling, rather than deleting them.
- If deletion stays, T8 and the dated prior-pin comment must quote the owner that now holds "renovation side pictures not stored".
- The plan's claim that task-544 owns them must be corrected, because the card does not say it.

### regression#3 MED: No check that regenerated goldens differ only where they should

Where: /Users/brettpreston_macmini/Buildo-wt-board/scripts/surfaces/report-page-capture.ts:5; Quote: The fixtures are never changed. Run twice it writes identical bytes.

What is wrong:
- The writer rebuilds `rendered_tree` and `fingerprint` from `response_fixture` for 40 page goldens, the 16 props goldens and web_landing.sample.json.
- C1 (the owed deletion) and C2 (the `loader` list) edit only report-page.json data, which core.ts and data.ts do not read. Every tree must stay byte-identical, so the only legitimate change is the `files.report-page.json` sha in each fingerprint.
- C3 adds `counts` to the response_fixture of v21 and entered. There the legitimate change is `response_fixture` plus the two fingerprint shas, and never `rendered_tree` or `view`.
- The plan states "only fingerprints move" and "same lines, no net churn", but section 8 gives no mechanical check. The only `git diff shows nothing` step is for the system map.
- A refreshed golden would hide a real tree change, such as a counts effect or a loader read leaking into buildPage.

What the plan must say instead:
- After each generator run in C1, C2 and C3, run `git diff -U0` over src/tests/fixtures/report-page/ and web_landing.sample.json, and show every changed line is a fingerprint line.
- For C3, allow only the `counts` block and the fingerprint lines.
- Record the numstat or output as red-evidence, and restore and name any other changed line.
- Add the same check for the mobile_parcel_detail.json slice: `loader` and `house.form_h` are added and nothing else moves.
- Counts must be copied from the `categoryCounts` output, and T10 must stay the lock that proves it.

### regression#4 LOW: The frozen-copy survive pins are not shown green on the unedited tree

Where: /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/surfaces/ReportBinding.tsx:1178; Quote: export const STORY_CONTENT_KEYS: string[] = [

What is wrong:
- The existing pin, reportPage.behaviour.test.tsx:212, compares the slice to SCREEN_CONTENT_KEYS, which spreads STORY_CONTENT_KEYS. It is circular and cannot catch a changed list.
- The plan's T2 and T4 fix that with frozen literal arrays, which is sound.
- T2 and T4 are scheduled inside C2, the same commit that deletes the lists. "G before and G after" is claimed only through the planted run, so nothing commits or records the frozen copy passing against the old code.
- A transcription slip in the frozen 57-key array would show up only as a red after the move. It would be misread as a move bug, or the array would be edited to match.

What the plan must say instead:
- Land T2 and T4 in a test-only commit, or run them on the unedited tree and keep that green result as red-evidence before the first C2 edit.
- State that the 57-key count (9 texts, 1 a11y, 4 words, 7 checks, 16 option, 20 list) is asserted in T2.

STATUS: 4 findings (0 CRITICAL, 0 HIGH, 3 MED, 1 LOW, 0 NIT); dropped 9