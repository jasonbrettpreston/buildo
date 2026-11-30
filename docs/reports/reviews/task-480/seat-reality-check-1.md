# Seat: reality-check: task-480 plan (PLAN-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Basis: Head sha cd4a41c5e9aa28ce339aa1951a22a95f33630baa (wf2/board). I read the whole task-480 card (plan and notes), RR-0575 to RR-0577, the walk findings, and the mock (index.html, all 273 lines, screens 1, 2, 3a, 3b and 4). I also read these source files: parcelSearchMatch.ts, lotForm.ts, semi-question.tsx, [parcelId].tsx, useParcelLookup.ts, recentSearchesStore.ts, authStore.ts sign-out, lookup route.ts and lookup-flow.ts, types.ts, parcelSearch.ts, reportPage.ts and tailwind.config.js. I ran two read-only node one-liners for the contrast ratios. Nothing was changed and no test was run.

## Checked and clean
- Items 3, 4, 5 and 6 match the mock exactly.
  - Item 3: "96 above, 36 below, gap 6" is `.wm{gap:6px;margin:96px 0 36px}` (MOCK:38). "800 40/44, -0.035em" is MOCK:39. "600 9/12, 0.18em" is MOCK:40. Side padding 20 is MOCK:31. Bar left padding 20 is MOCK:43.
  - Item 3, drop-down open: 44 above and 24 below match the screen 2 inline style (MOCK:163).
  - Item 4: "28 above, 11/15" is `.count{margin:28px 0 0;font:11px/15px}` (MOCK:48).
  - Item 5: 40 above is `.recent{margin-top:40px}` (MOCK:49). The title "600 11/15, 0.1em, uppercase" is MOCK:50. Clock 18, row 14/20, gap 12, row min-height 46, and a hairline on all rows but the first match MOCK:51-53 and :145.
  - Item 6: "16 above, 12 below, 11/15" is `.legal{margin:auto 0 12px;padding-top:16px}` (MOCK:54).
- Items 7, 12 and 13, and the wording.
  - Item 7: "10 above, 6 below" is MOCK:57. "rows 52, sides 20, gap 12" is MOCK:58. "Message row 14/20/12" is the padding at MOCK:63.
  - Item 12: the 56 px tile, 26 px glyph, heading 700 20/26, second line 14/20, 48 px button with radius 14 and 16 from the bottom match MOCK:109-112 and :250.
  - Item 13: the pinned block "pad 10/20/12, hairline, gap 6, dates 10/14" matches MOCK:94-95.
  - The mock strings are quoted correctly: "Search Toronto Addresses" (:142), "This is an estimate, not 100% accurate." (:149), "MaxBLD covers Toronto addresses only." (:172) and "This lot is not counted against your reports." (:248).
  - The 24 px semi gap is ruled in RR-0577. The plan's contrast figures hold: #a39a8b on white is 2.78 (plan: about 2.8), and #8a8172 on white is 3.84 (plan: "about 3.9", slightly high).
- Item 14, server side.
  - route.ts:125-131 shows a fast read with semi=answered on an unstored lot gives page null, so meter is `not_produced` (nothing counted). The later report read, which carries semi=answered, counts once.
  - A stored page is counted at the fast read itself. The phone then seeds `['parcel-lookup']` and sends no second read, so it is counted once.
  - The plan's statement that lookup-flow.ts needs no logic change is right. `held` at lookup-flow.ts:130 clears on semi=answered, and the checked view is built when `page === null && !held`.
- Item 8, real inputs. The check lives in `isOutsideToronto`. "108 yonge, ottawa" and "100 king st, hamilton" are caught. A comma plus a Toronto municipality, such as "26 Markham St, Toronto", is not caught, which is correct. "108 yonge ottawa" is not caught; the plan states this.
- The plan's list of stale line numbers and its three resolved v1 conditionals are plausible. I spot-checked SEMI:82 and the Continue flow.

## Findings

### reality-check#1 HIGH: Item 10 as written does not make a reopened, answered lot open the report; the report read itself still goes out without `semi=answered`.
Evidence: `[parcelId].tsx` reads `const semiParam = typeof semi === 'string' ? semi : undefined; const r = useReportScreen(parcelId, semiParam);`. In useParcelLookup.ts, `const sendFast = semi === undefined && !cachedPage;`, and lookup-flow.ts:130 has `const held = lotForm?.unsure === true && semi !== 'answered';`. The plan (item 10) changes only `needsSemiQuestion`, which "reads only the route param (lotForm.ts:29-31)".
Why it matters: A reopen from Recent searches carries no `semi` param. The server holds an unsure lot's page, so page is null, no lines are sent, and the meter says `semi_pending`. If only the "ask" decision reads the store, the operator's 118 Brookbanks case would show no report instead of re-asking.
Minimum fix: State that `useReportScreen`, the fast read and the report read take `semi` from route-or-store, and add a behaviour test that reopens an answered unsure lot with no route param and expects a page and no redirect.

### reality-check#2 MED: Item 11 may not fix what he saw, "83 Ulster St opens a report headed 202 Lippincott", and could hide a wrong match.
Evidence: useParcelLookup.ts has `address: report.data?.match?.address || checking.data?.match?.address || null`. The plan says "useReportScreen prefers it" (the typed or tapped `addr` param). Its own UNVERIFIED list says "What the server match address reads for '83 ulster st'". The plan never says whether `addr` is the typed text or the matched address for a typed Enter or a recent-chip tap.
Why it matters: A typed `addr` can show "83 ulster st" over a body for another lot, which masks a real resolution bug. A matched `addr` equals today's title and fixes nothing. A partial typed entry such as "17 derwyn" would become the title. Recent chips store the typed query, not an address.
Minimum fix: Name the source of `addr` for each of the three entries (tapped row, typed Enter, recent chip, which re-runs the search), and add a red test for the 83 Ulster case.

### reality-check#3 MED: Item 9 removes Continue but draws nothing while the tap's lookup runs.
Evidence: semi-question.tsx has `submittingRef.current = true; setSubmitting(true);` and a wait bounded by SEMI_CONTINUE_WAIT_MS (60 000 ms). The plan's UNVERIFIED says "item 9 leaves busy (SemiQuestionBinding.tsx:32) with no row".
Why it matters: The latch ignores further taps and the Continue button was the only busy surface. A tap can then look dead for up to 60 s on a bad connection. The operator already complained about a silent wait (walk L1, "10 seconds").
Minimum fix: Give the tapped answer a visible pending state (selected highlight plus a spinner) and add a test for it.

### reality-check#4 MED: The plan gives no colour for the small grey lines. The mock's colour is below the guide, and the app has already rejected it once.
Evidence: MOCK:8 `--soft:#8a8172` is used for the tagline (:40), count (:48), legal (:54), dates (:94) and clock icons (:53). tailwind.config.js has `'report-soft': '#655f55'`, and parcelSearch.ts says "the mock's #8a8172 is under WCAG AA on the page; report-soft is 5.61:1".
Why it matters: I computed #8a8172 on the page #f4f1eb as 3.41:1, at 9 to 11 px. #655f55 on the page is 5.61 and on white 6.32. The plan's Q1 option B, "report-field #8a8172 about 3.9", is also under 4.5 and is the very colour at 3.41 on the page. Q1 covers only the placeholder, so the builder has no stated colour for five other lines or for the icons. The search icon in the mock is `--t2` #4d4841, but the plan says only "muted".
Minimum fix: List a colour token for every size-cited line and icon, and say plainly where it differs from the mock.

### reality-check#5 MED: Item 8 stops at a short list of cities, but he said "ottawa or any city".
Evidence: walk findings, "This message should come up as soon as you type ottawa or any city". parcelSearchMatch.ts `NON_TORONTO_MUNICIPALITIES` holds 42 names, and the plan says "Carried, no question" about the comma only.
Why it matters: "108 yonge, calgary" or ", sudbury" or ", montreal" shows no message while typing. He will test other cities, since he asked for "any scenarios". "108 yonge ottawa" with no comma is also silent, as the plan says. The rest of the item 8 behaviour I checked is clean (see "Checked and clean").
Minimum fix: Tell him in the plan which cities are covered and that no comma means no message, or show the message for any text after a comma that is not a Toronto name.

### reality-check#6 MED: The mock's whole Screen 3a/3b loading design is partly dropped without saying so.
Evidence: MOCK:194-200 and :222-227 draw a rolling "wheel" of lines, with a faded mask (:100), past lines dimmed (:103), one line in focus (:104), and 13/18 text. The plan's item 13 says only "label and lines in a ScrollView". The existing line style is 14/20 (reportPage.ts `checkText`).
Why it matters: The card's own text says the animation is on card 2, but the plan does not say the wheel is on card 2 too. The built loading screen would be a plain scroll list, not what he approved.
Minimum fix: Say that the wheel and the 13/18 lines are built here or on the card 2 plan, and list them in the Files and tests.

### reality-check#7 LOW: Mock detail on screens 1, 2 and 4 is dropped without a word.
Evidence: MOCK:41 `.box{border:1px solid var(--field-b);border-radius:26px;box-shadow}`. MOCK:42 gives an open box the stronger shadow. MOCK:61 gives the matched part of a suggestion weight 700, the rest 15/20 at 500. MOCK:65 gives the outside message a 15/20 title with a 13/18 line under it in `--t3`. MOCK:93 gives the Back to search button a ghost style (transparent, 1px border). MOCK:111 caps the second line at 28ch.
Why it matters: "Built whole" is the design brief. Some of these may already exist in the app (a 26 px box exists), but the plan does not say so, and the ghost button is not in the plan.
Minimum fix: Add one sentence confirming each is already built or add it to the items.

### reality-check#8 LOW: Item 10 is silent on when the answer is written, how big the store can grow, and whether sign-out clears it in a test.
Evidence: recentSearchesStore.ts caps at `sliceNumber(searchSlice, 'recent_max')`. The plan says the new store is "copied from recentSearchesStore.ts" and "the recent list drops entries at 3". storeReset.coverage.test.ts only checks that `signOut` text calls `.reset()`.
Why it matters: The plan does not say a failed tap must not be remembered, and it states no cap or expiry on the lot-keyed map. It lists no test where user A's answer is gone for user B after `clearLocalSessionState`.
Minimum fix: Write the answer only after the lookup succeeds, set a bounded size, and add a sign-out behaviour test.

### reality-check#9 LOW: Item 13's "ten lines on a small phone" is untested and its arithmetic is vague.
Evidence: The plan's UNVERIFIED says "nearly fill an 844 px screen by arithmetic". At 14/20 with gap 9, ten lines are 10x20 + 9x9 = 281 px, plus 20 + 16 + 18 of padding, label and gap. That is about 335 px, not "nearly" 844, and it grows with large text size or wrapped lines. The listed tests (reportChecked.behaviour:187 and :121, goldens) check structure.
Why it matters: No test sets font scale or a short screen. The structural test alone would pass even if the pinned block hid under the nav bar on a real phone.
Minimum fix: Add a test with a larger font scale that asserts the pinned block sits outside the ScrollView, and measure on the phone.

### reality-check#10 NIT: `addr` is a plain route parameter shown as a title.
Evidence: The plan appends `addr` to lot routes (PSM:378-387). A deep link can set any text.
Why it matters: It is display only, but untrusted.
Minimum fix: Cap its length and show it as plain text.

UNVERIFIED: I did not measure real phone rendering or font scaling, and I did not run any test. I did not check whether the seeded `['parcel-checking']` data survives with the query disabled (the plan flags this too). I did not check whether a limit-reached 403 on the fast answered read shows the wall or just the semi error page. I did not read the server queue row MF-102 or the card's Definition of Done. The count of 90 Files entries comes from one script run on the plan's Files line, and I did not compare it against the card's own Files line. The district line under suggestions is left to the operator's pending answer.
