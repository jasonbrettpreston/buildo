# Fold check: task-499 plan review, round 1
Checked by: Board-Check-F3 (a separate Claude Sonnet session; not the planner, not the grounder)
Verdict: PASS
Advisories A1 to A6 are listed below; none blocks the fold.
Disclosure: one of my narrow read-only greps wrongly redirected its output to /private/tmp/x. That is a stray write outside the board, with no board or card file touched. I cannot delete it from here. The caller may remove it.

1. Count: PASS.
- The grounder file has 161 verdicts: 75 CONFIRMED, 16 CONFLICT, 70 REJECTED.
- The triage has 91 id lines, which is 75 + 16.
- A sorted diff of the non-REJECTED ids against the triage ids is identical. The grounder's seat ids and the triage's integration#, reality-check# and regression# ids match one to one.
- No id is doubled (the duplicate listing is empty). No REJECTED id is triaged.
- The grounder file ends with the expected Plan line.

2. Form: PASS.
- All 91 lines are folded:"quote" (75) or ruling:RR-NNNN (16). There are no task: lines and no other outcome forms.
- All 16 CONFLICT ids are triaged ruling. None is triaged folded.

3. Quotes: PASS.
- A loop of 75 fixed-string greps found every folded quote verbatim in the card file. None is missing.
- These quotes sit in the plan sections: "Board wf2/board 6ba91d2a1", "MORNING-DECISIONS.md:786", "listWin rows 6, rowH 28 ...", "BC8 holds the ten rows ...".

4. Highest severity (10 HIGH, then 10 MED): PASS. The plan carries each smallest change, or the thing left the card.
- HIGH, carried:
  - error-paths#3 and regression#6 are carried. Section 4 W says the stage unmounts on gaveUp, an error and a miss. Cases W12 to W15 cover them.
  - regression#1 is carried: "ready needs storyDone, and running also requires storyDone", with W1.
  - regression#3 is carried: BA7, BA9 and BA2 are named re-pins, with the cover kind.
  - regression#4 is carried: W re-pins the entitlement cite. The descriptor and census are on the Files line.
  - integration#5 is carried: section 7 says each generated page is regenerated in the commit that changes its inputs. The W commit lists the 127 pages. N has the rule-lists page.
- HIGH, left the card:
  - integration#1 and #2 (zone read, ledger entry, registry row) are in section 0 "leave the card".
  - integration#3 is in the same section: the five props goldens no longer change.
  - integration#7 is in the same section: ErrorBoundary and its files leave the card.
  - These match RR-0770: nothing read from the server for the list, no server change.
- MED, carried:
  - 98#3: M makes no built-with-no-patch claim.
  - surface-136#1: the FE-44 deviation is in N.
  - eng-all#4: one fast-check property per new pure function (see A1).
  - error-paths#2 and regression#7: the failed drawing goes to the error state.
  - ux#2: stillList as its own named container.
  - integration#15: FP_FILES inputs untouched, with the shared-paths list.
  - regression#10 and #11: D leaves marks() and rollerAt as landed; the planted-fault proof.
- MED, left the card:
  - inc-1#5 and plan-protocol#6 (lot-line producer test).
  - error-paths#1 (server story member).
  - integration#8 (contract whitelist unchanged).
  - error-paths#6 and ux#4 (the zone line shows the by-law name alone, no colon).
- Advisory A1: eng-all#4 asked for named properties (rollerAt never above target and non-decreasing, sampleOf positive, thetaAt and camAt hold the stops). Section 6 gives only the generic sentence.

5. The 16 rulings: PASS. No stretch found for the ones I read as deciding the id. Advisories are A2 to A4.
- Cover icon (inc-1#6, step-132#4, reality-check#9) to RR-0769: decided by the operator's "4. yes just bottom right". The card keeps the house icon and removes the bottom-right mark.
- mobile-90#1 to RR-0771: "C 30". Decided.
- eng-all#2 to RR-0771: "server's off is enough". Decided.
- regression#8 to RR-0771: "B yes" (still cover, View report after the minimum wait). Decided. W17 pins a mid-story flip.
- regression#9 to RR-0771: "A yes" (label "Building your report", ready announced). Decided.
- ux#3 to RR-0770: "no longer pulls any live information or search specific". Decided: a fixed list with ticks.
- regression#2 to RR-0769: "6. retirn the roll back". Decided.
- reality-check#19 to RR-0769: "1. yes", the three review parts. Decided. The plan still stays at two parts, with a 150,000 stop.
- plan-protocol#7 and mobile-99-p1#3 to RR-0772: Option 6 title in the report and "the animation takes the report's names". Decided.
- reread#2 to RR-0773: "1. recommendation", the phone copy with a guard test. Decided; BC5 is the guard.
- reread#3 to RR-0773: "2. recommendation", check lines stay on a lookup failure or give-up. Decided.
- The RR-0769 (12) stretch is fixed in v4. The Description and plan apply "no check lines" only to a failed drawing. They cite RR-0492 item 2 for lookup endings. The RR-0773 Reading says the same.
- A2: ms-1#5 (ErrorBoundary joining REPORT_HOST) rests on RR-0769 (12), "Just goes to error". The operator did not speak of a binding. The plan avoids the issue by adding no ErrorBoundary binding, so the ruling carries the id only by that avoidance.
- A3: plan-protocol#3 (are Q5 to Q8 settled) rests on RR-0769 (9) (the hold, yes). That covers only the hold. The SvgXml and RR-0668 Q7 parts rest on RR-0708 and RR-0668, not on that ruling.
- A4: the lookup endings. RR-0773 (2) words "gives up or finds no report" keep the lines as far as they got. The plan says a miss shows the landed centred no-report screen. This is likely the landed rule (RR-0492), but the planner should confirm the plan does not contradict RR-0773 for a miss.

6. Review block: PASS. The card says "75 folded, 0 task, 16 ruling, 0 wontfix, 0 pile". That equals the triage (75 folded, 16 ruling, 91 lines). The listed severity lines carry the same ids and outcomes. reread#2 and #3 are CRITICAL ruling RR-0773.

7. Contradictions: PASS.
- RR-0757: the plain check marks and the blank bottom right are in the Description and in Not in scope. The cover icon follows RR-0769 (4).
- RR-0769: the one-second hold, the retired roll-back and the artifact order are carried. Rule 12 is applied to a failed drawing only.
- RR-0770: Description and BC9 say the list is fixed content, with no checked view or lot value. The server story member, zone read and short-list rule are out. The zone line is the by-law name alone.
- RR-0771: label "Building your report", ready announced, Reduce Motion still cover with View report after the minimum wait, a 30 fps pass mark with the measured figure reported, and the server's off as the switch recorded in the Spec 100 note.
- RR-0772 and RR-0773: names are the report's, with the phone copy and the BC5 guard.
- A5: the SW-ENDING and SW-NAMES-ROUTE sections still read as "switch points still open", though RR-0773 now rules both. The Description cites RR-0492 for endings, not RR-0773. This is cosmetic, but the lane could read them as undecided.

8. Files line: PASS.
- It is plain comma-separated paths with no globs. The card file is first, and it lists no queue file.
- Every file the commits P, D, F, W and N name is covered: the buildAnimation, buildScene, buildFrame and BuildAnimation.tsx set and their tests, the property test, panels/MF-114.json, the hook, lotForm, binding, host, route, bindings.json, the descriptor and census, the content file and slice, the Spec 90, 99, 100, 126, 135 and 136 files, the rule map, the rule-lists page, the 127 pages and the system map.
- A6, advisory:
  - The path mobile/app/(app)/parcel-tool/[parcelId].tsx contains brackets and parentheses. A tool that reads the Files line as globs may mis-read it.
  - docs/specs/00-architecture/00_system_map.md and src/tests/surfaces/surface-conformance.logic.test.ts are on the Files line. Section 0 lists them as task-506 and task-390 shared paths. The card edits them and cites no lines there, so I judge it consistent.
  - The lane outputs (fps.out, red .out files, PART1-SIZE.txt) are not on the line. This looks intended.

Plan: task-499 sha256:5e7aacf2da09
