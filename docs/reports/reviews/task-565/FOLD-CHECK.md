Grounder: Plan-Grounder-H4
Lane: mcshell565
Checked by: Plan-Grounder-H4
Read: PLAN-565-v3.txt (all 64,827 bytes, cited as P:n), PLANNER-HANDBACK-3.txt (FILES LINE, CARD NOTES, NOTES), TRIAGE-PLAN.md (129 lines), my GROUNDER-PLAN.md, the card as `backlog task view task-565 --plain` (Description, Files line, size line, 27 acceptance lines, Implementation Plan, the round line, the outcome lines, notes), MORNING-DECISIONS.md RR-1365 as quoted in the card notes, and the code spot-opens listed below. Board HEAD f8a357a4e.

1. Triage coverage. TRIAGE-PLAN.md has 129 lines and 129 distinct ids. My 138 verdicts minus the 9 REJECTED (s7-s11#7, s7-s11#8, mobile-90#5, mobile-98#3, mobile-99-p2#6, surface-136#4, error-paths#7, security#1, security#2) leave 129, and the two id sets are equal. A grep -F run put each of the 129 triage quotes on exactly one plan line, with no NOTFOUND.

2. Fold text on each plan line. For all 129 ids I opened the plan line that carries the triage quote and compared it with my Fold text. Each carries the full form, not a weaker one. The groups, by plan line:
- Wordmark, P:104: 800 13/16, opacity .88, pointerEvents none.
- Bar, P:95: pill 48 high, 800 16/20, back and gear 44 round in a 48 hit, gap 10, padding 16, heart at REPORT_HEART.size 22.
- Motion data, P:107: cardEaseMs, sheetSlideMs, toastFadeMs, toastHoldMs, popMs and the roll window all 0 when Reduce Motion is settled and on.
- Slot first draw plus onLayout, P:109.
- Gradient stops, P:105.
- D4 model-bottom table, P:108.
- D7 maxW and the no-maths rule, P:92 and P:88.
- Sheet reuses BottomSheet, REPORT_SHEET, H.scrim and BottomSheetBackdrop, P:151.
- Haptics, P:145.
- unitsStore, P:73: lazy MMKV, shape guard, same value notifies nobody, reset, joins wireStoreLogging.
- Spec 99 additive dated note, P:74.
- Toast, Undo only after a track, and the failure overlay, P:140-144.
- Option heart, P:163.
- areaSplitOf with the FE-45 deviations rows, P:70.
- O2 suffix rule, P:162.
- D1 no city, P:134.
- Keyed state K1 to K6, P:120-125.
- Generators G5 to G8, P:181-184.
- Tests T-F1..T-F6, T-R, T-W, T-H and T-U: P:196-208, P:214-218 and the C-lines.
- Set shell at 768 for text 100, 130, 160 and 200, P:218 (section 8).
- Camera ruled open, owner task-576, P:51.
- Re-pinned cites to page_v21, P:62.
- Lines marked red, guard or green-both, P:191.
- C7 with REPORT.md and TRIAGE.md, P:208.
- M8 rows 1 to 38, P:231-270.
- Standard lines, P:299.
- S1, P:315.

3. Design rulings.
- O1 and O2: P:70 and P:162, with the CONFLICTS C3 note.
- O3: gradient drawn, C6.
- O4: lane paths dated 2026-12-23, with the launch-date caveat in the card note.
- O5: C0 and C7.
- O6: the 48 hit box around the 44 round back, C9.
- D1: P:134.
- D2 and D3: C11 and the two card dated notes marked OPEN FOR THE OPERATOR. D2 means a no changes one content value each. D3 means a no adds an Undo that restores the saved option and concept. The Spec 126 note for D3 is at P:142.
- D4: P:108.
- D5: C10, with the fallback and the Files line to be extended by the orchestrator first.
- D6: P:40.
- D7: P:88 and P:92.
- D8: section 14. Re-count by group is R 122,600, D 31,500, G 31,500, F 12,000, tests 108,000. The sum is 305,600, and times 1.08 is 330,048. That is inside my own 326,000 to 344,000 range. The line reads 330,000 / 345,000 / 348,000, under the 350,000 ceiling.

4. REJECTED findings. The 9 ids caused no plan change. NOTES says so. C3 keeps cost parsing UNVERIFIED, and the unitsStore tests include the stored-metric first-render case. I found no plan line that exists only because of a REJECTED id.

5. Nothing cut, deferred or split. Section 14 says no split (RR-1238) and nothing cut (RR-1221). The only handoffs are the ruled-open comparison rows owned by their own cards (task-576 loader pairs and camera, task-578 chips, task-575 card contents, task-566, task-579 and task-567 option and sheet groups). Those were already outside the card, and the notes to task-575, task-576, task-577, task-578, task-581 and task-277 add only owner text. No acceptance line is moved to another card.

6. Acceptance walk, all 27 lines, per P:680. The card shows 27 `- [ ]` lines.
- #1 to #7 are met by M1 to M7.
- #8 is C2.
- #9 is 5.1 with T-B6.
- #10 is 3 and 5.4.
- #11 is 5.3 with T-U1.
- #12 is section 2.
- #13 is 5.1 and 5.2 with T-B7.
- #14 is 5.5 with K2.
- #15 is 5.6.
- #16 is 5.7 with T-F1.
- #17 is 5.9.
- #18 is C6 and section 8.
- #19 is section 10.
- #20 is section 13.
- #21 is section 11 with row 34.
- #22 is 3 with T-F2.
- #23 is 5.8.
- #24 is 5.1 with T-B4.
- #25 is 5.3 with M5.
- #26 is 4 with T-K1.
- #27 is 5.10 with T-N1.
The plan settles for less than none of them. Acceptance texts #10, #11, #13, #14, #17, #18 and the #27 add were changed exactly as written in CARD NOTES. #13 holds the D1 and D3 wording, #14 the first option section and the fixed labels, #17 shell.unit_m2, #18 topbubble, #10 shellModelBottom.ts and D4, and #27 is present.

7. Card notes applied.
- Dependency: the Description reads task-572, and the graph shows TASK-572 as the direct dependency.
- Size line: 330,000 / 345,000 / stop 348,000.
- Five dated notes are present: the RR-1365 note, D2, D3, the Spec 90 exceptions and the UNVERIFIED items.
- The Files line is replaced.
- The card lists 93 outcome lines under the round line, which the tool built. The 129 triage lines sit inside the plan, and all 129 ids are there. This is not a defect.

8. READER CHECK (P:324-420). It names the value read for each seat-caught test:
- BC2: the build.* set equal to its list and to the content (:30, :64). The new key is shell.unit_m2, so the set is unchanged. I opened build-animation-content.logic.test.ts:60-66 and confirmed the `Object.keys(BUILD)` equality at :64.
- report-no-maths: bindings.json modules[] hold ReportBinding, ReportPageHost, BuildAnimation and SurfaceRenderer. The test expects scanModules(ROOT) to equal [] at :242, and I opened it. P:88 puts all numbers in reportSizing, shellModelBottom and useReportShell, outside those four modules.
- handbook-rule-map :377 and :493, with G6 rewriting the map.
- report-colours :50-53 and :118 (shadow-report-card stays 7).
- system-map.infra :30, with G7 rewriting.
- surface-registry.infra :113-116, with G8. This is Spec 132 territory and is not ruled here.
- The host picture tests: surface-conformance :1007-1022, report-gallery :173-176, buildAnimation.behaviour :389-394 and the page_v21 view readers.
Also covered: storeReset.coverage :114-120, stateDebug.prod :125-134, spec99.mandates.lint, parcel-tool-meter :240-258, lotMapScreens.golden :30 and the 57 importers one by one. The result is stated as unexplained 0. Every reader names a value, not only "not changed".

9. Failure-path block. P:268-282 has all seven kinds (null, link expired, request fails, row absent, user not entitled, Reduce Motion, read error). A to F are in P:298-300. S1 to S6 are in P:313-318. M1 to M8 are in P:299 and section 10. The traps are in section 12.

10. Files line, 53 paths, checked both ways. The count of 53 is right. I checked each path's basename or its short name in the plan and found every one used or named. Short-name matches covered reportPage.behaviour, reportScreen.mount, reportChecked, the census and descriptors (the G8 census notes on mobile_parcel_detail and the tracked remove contract), and Specs 98, 126 and 135. Plan paths not on the line are all stated as not changed or read only: tracked.ts, useTrackedLots.ts, useParcelLookup.ts, haptics.ts, semiAnswersStore.ts, report-page.json and BuildAnimation.tsx. The plan changes none of them. The G8 writer scripts/violations/generate-surface-registry.mjs is not changed, and its outputs are on the line. I opened it. `--emit-descriptors` at :1596 writes descriptors and types. `--check` at :1616 compares the registry, the review queue and the descriptors against the census. The Files line holds the two descriptors and 127-surface-registry.md, so G8 is covered. 127-surface-review-queue.md is not on the line, and P:184 says it must not move (off-list if it does). That is the planner's own caveat in NOTES.

11. Generator facts. generate-surface-handbook.mjs writes the handbook and the rule map (ruleMapRel). generate-system-map.mjs writes 00-architecture/00_system_map.md (OUTPUT :20, write :210). Both outputs are on the Files line.

12. Observations that owe no plan change (LOW).
a. src/tests/surfaces/report-mobile.logic.test.ts is on the Files line and priced at 1,500, but the plan names it only in the size line. It is a reader of the props goldens that G2 rewrites. A path on the line that is only priced is harmless, and the planner may keep it.
b. The plan header says cites were re-read at 8dc8b3c0f, and the board head is now f8a357a4e. Trap 4 already makes the lane re-read cites on its own tree.
c. P:141 reads "The track route already answer". That is the existing term for the already answer, left as written.
d. The Spec 132 step-132 rule list enters the gate through the two descriptors. As instructed, I have not ruled it. Its lens comes after this sign-off.

Defects found: none.
Verdict: PASS
Plan: task-565 sha256:fe1d6b8d43f2
