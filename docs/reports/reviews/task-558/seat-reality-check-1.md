Seat: reality-check
Head: 41089b6bfbf9c407219fd5fde64724eb7bc3cdfd
Plan: task-558 at 41089b6bfbf9c407219fd5fde64724eb7bc3cdfd (PLAN-558-v2)

Method. I read the plan whole, then opened every cited source at the worktree head. That covered Specs 136, 126, 135 and 137, the report-schema files, MORNING-DECISIONS.md (every RR heading and body, plus the lines :6742, :6762, :6974, :6985, :6991), and PRE-PLAN-CHECKLIST.txt. I compared section 4 of the new file with the checklist letter by letter and counted the trap line's characters. I ran no tests and used no database. The new file does not exist yet (expected), so section 4 was checked against the plan text.

### reality-check#1 MED: Checklist item C3 changes meaning. The file says "Seats asked as in section 3", but the checklist's C3 is "the integration seat is asked for all files and tests that read what the plan moves".
Evidence. /Users/brettpreston_macmini/Buildo-scratch/plan-phone-adoption-20261216/task556/PRE-PLAN-CHECKLIST.txt, line C3: "Seats: the integration seat is asked for all files and tests that read what the plan moves." Plan section 3a, new file section 4: "C3 Seats asked as in section 3." Section 3 of the file does carry the backward question about files and tests that read what the card moves, so the content survives. But the item now points at the section and no longer says what is asked.
Fix. Change the C3 line in the new file to: "C3 Seats asked as in section 3; the integration seat is asked for all files and tests that read what the plan moves."

### reality-check#2 LOW: Checklist item C2 drops the checklist's sentence "Ruling quotes under ## RR-NNNN ( headings." The file also reads "then the real run", which the checklist words as "before the real run".
Evidence. PRE-PLAN-CHECKLIST.txt, line C2: "plan-readers, then the plan-prep review dry run, before the real run. Ruling quotes under "## RR-NNNN (" headings." Plan file line: "C2 plan-readers, then the plan-prep review dry run, then the real run." The step order is the same, but the heading rule is gone. That rule is what makes quotes findable, and it is the form my own check relied on.
Fix. Append to the C2 line: "Ruling quotes sit under ## RR-NNNN ( headings."

### reality-check#3 LOW: Several checklist lines are shortened and lose a rider. The item is the same in each case, but each loses a clause.
Evidence. Checklist A1 has the working limits "build about 150,000 bytes, plan about 70,000 characters at launch"; the file has only "over the limits, split now". Checklist A3 names what is claimed ("MF-144, FE-74, round-284 and any migration or contract number"); the file says "Ids claimed". Checklist E2 ends "not asked of the operator"; the file ends "a grounder rules; the lane goes on". Checklist D5 has "ONE Agent call (opus)"; the file has "one Agent call". Checklist B8 says "or asked of the grounder"; the file says "or the grounder's brief" (same meaning).
Fix. Optional. Add "(build about 150,000 bytes, plan about 70,000 characters)" to A1 and "; not asked of the operator" to E2. The file already says it is over the 6,000 guide, so the cost is small.

### reality-check#4 LOW: The banner's phrase "replaces no rule list (RR-1275)" is not what RR-1275 says.
Evidence. MORNING-DECISIONS.md:6956-6961 (RR-1275) says "condense the rulings that apply - designate the mock as the standard etc." and the orchestrator's reading is "in place of restating every ruling per card". Nothing in RR-1275 mentions rule lists. The nearest support is RR-1276's reading, "The standard itself is unchanged (same handbooks, same suite)". Likewise RR-1276 says it is not a ruling "on fe.48", while the 126 and FE-48 notes cite RR-1276 beside RR-1278. That is only a risk if RR-1276 is read as ruling on fe.48.
Fix. Change the banner to "It condenses the rulings that apply (RR-1275) and replaces no rule list (RR-1276: same handbooks, same suite)". In the 126 note, keep RR-1276 only for the "standard for the report" clause, as it is now.

### reality-check#5 LOW: The plan's own header is stale. The file begins "PLAN-558-v1 ... board wf2/board at 9634b2713 (every cite below was re-read at this head)". The file is v2, and the worktree head is 41089b6.
Evidence. PLAN-558-v2.card.txt line 1: "PLAN-558-v1 · task-558 ... at 9634b2713". Checked at 41089b6, every line cite the plan relies on still holds: 136:46/49/85/133/139/148/172/193, 126:75/77/79, 135:70, and 137:226 and :240 with the dated note at :241.
Fix. Change line 1 to "PLAN-558-v2" and give the head against which the cites were last re-read.

### reality-check#6 NIT: Every fe id cited exists at the line given and says what the text claims.
Evidence. 136_mcfrontend_handbook.md:46 "fe.05 P4 Single source ... no maths in the UI"; :49 fe.06 "disclosures, confidence, "at least", not_evaluated, not_modelled always shown"; :85 fe.18 "every displayed field binds to a source in the closed set"; :133 fe.34 "each part is one shown text bound to a declared field ... a number throws"; :139 fe.36 "Navigation is a route"; :148 fe.39 "An empty field shows "Not yet evaluated", never 0"; :172 fe.47 "Tunables are data"; :193 fe.54 "A visible state for every failure".
Fix. None.

### reality-check#7 NIT: Every RR heading exists, and each ruling says what the file attributes to it.
Evidence. Headings found for RR-1198, 1221, 1238, 1242, 1248, 1251, 1260 to 1270, 1272, 1274, 1275, 1276, 1278, 1280 and 1281; none is missing. Checked against the rule text:
- RR-1198 gives "at 200% accept cut text" and "We don't want more lines".
- RR-1263 item 2 gives "Text accessibility to 130% works on the mock"; item 7 gives "The mock should be the standard".
- RR-1266 names the seven switches.
- RR-1267 gives "what it deletes, what it reuses".
- RR-1264 says the 3D concepts ship and open at best fit; RR-1251 says "no user will ever see these".
- RR-1262 gives "turn on new options only when they are ready"; RR-1270 item 4 gives "laneway and six-plex hidden until each has a switch-on card".
- RR-1268 O, RR-1272 and RR-1274 give the bubble content and the fit to max build.
- RR-1269 gives the file names as nomenclature, with a "NOT YET CONFIRMED" heading. The reading is list B, and RR-1270 leaves it standing.
Fix. None.

### reality-check#8 NIT: The line numbers and the three "verbatim" operator quotes are exact.
Evidence. MORNING-DECISIONS.md:6985 is "Operator, verbatim: "This is my concern - needs to be apart of the task plan or something added now - with the pre-checklist etc and all the planning"" (heading at :6984). :6991 is "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it" (heading :6990). :6974 starts "I agree if the grounder agrees 1. The approved phone report mock is the standard...". :6762 is "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen". :6742 (RR-1238) is the operator's sizing text, so "no split after the plan" is a fair paraphrase. "1 and 2 yes" is a true leading fragment of the :6991 line, and "I agree if the grounder agrees" is a true fragment of :6974.
Fix. None.

### reality-check#9 NIT: The trap line meets the length and source tests, and the Spec 126 and Spec 135 cites hold.
Evidence. The trap line as written is 306 characters (counted with wc -m), under the 320 limit. It starts "15. " and contains "MORNING-DECISIONS.md:6985", which matches \S+:\d+. The test pattern at src/tests/backlog/backlog-brief.logic.test.ts:127-133 allows 1 to 15 items, and trap 14 is at 137_mcqueue.md:240, so the insert at 241 is correct. The join rule at 137:226 reads "At most 15 traps, one line each with its source". The pin to change is rule-lists.logic.test.ts:1323 and :1326, which now read "still 14 traps" and toHaveLength(14).
- Spec 126 items: 126:75 is item 4 ("Existing components only"); :77 is item 6 ("recorded verbatim, dated, landed and cited"); :79 is item 8 ("Scratch mocks are design inputs only").
- Spec 135 line 70 is the FE-48 row. It ends "Nothing checks the first sentence today. |" and is OWED, as the plan says.
- scripts/analysis/report-schema.mjs exists, and :25 is "--check   exit 1 on output drift". scripts/surfaces/_schema/report-page.json, report-page.schema.json and report-v2.decl.json all exist.
Fix. None.

Checklist comparison, letter by letter, 33 items. Present and the same item: A1, A2, A3, A4, A5, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, C1, C4, C5, C6, D1, D2, D3, D4, D5, E1, E3, E4, E5, E6, F1. Same item but with a rider dropped: C2 (finding 2), E2 and A1 (finding 3). Meaning narrowed: C3 (finding 1). The letters are in order and none is renumbered or merged. The ADDED "bound overlap" item is left out and the plan says so. The checklist's closing "Scope ruled" line (RR-1255, RR-1254) is also not carried; it is not an item.

Checked and found correct: all eight fe ids; all RR ids and every "item N" reference (RR-1263 items 2 and 7, RR-1270 item 4, RR-1268 O); the line numbers :6985, :6991, :6974, :6762 and :6742; the verbatim quotes in the notes; Spec 126 items 4, 6 and 8 at 126:75, :77 and :79; the FE-48 row at 135:70 and its OWED status; every path cited; the trap line at 306 characters with a path:line source; the placement of the trap after line 240; the 33-item count and the letter order of section 4. UNVERIFIED: the new file's final text and its 7,488-character count (the file does not exist yet), and the scripts-side parser claims in plan sections 3d, 4 and 9 (cite-parse, generators), which were outside this seat's question.
