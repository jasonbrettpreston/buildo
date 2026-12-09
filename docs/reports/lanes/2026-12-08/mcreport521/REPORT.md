# REPORT mcreport521 (task-521, MF-126) - 2026-12-08 - closed BUILT

Status line (Spec 137 rule 3): mcreport521 lane · The summary section: the This-lot box and the phone options sheet · BUILT (not folded).

## What the operator sees
- Wide web, 1100 px and wider: a sticky box to the right of the report column: "8 Possibilities" with the option rows (the same item markup as the
  summary at the top), "This lot" with Lot size, Frontage × depth and Zone (each the text of About this lot's own part; a missing value shows the dash),
  and "All lot details" linking to About this lot. Below 1100 px the page is unchanged; the summary stays at the top at every width.
- Phone: on a drawn report the address in the top bar is a 44 px button (spoken hint "Show all options", the down chevron, RR-0922 item 2) that opens a
  bottom sheet "8 Possibilities" with the drawn options and Close; Close, a swipe down, the backdrop and Android Back close it; loading screens keep a plain address.
- Gap table: "This lot box" and "Phone options sheet" are gone (146 rows: 117 gaps, 66 with a task).

## Commits (wf2/mcreport521)
- c177536af commit 0, prereg-MF-126-1 (round 264).
- 0155135a5 the work commit C1 (pre-commit related run 67 files passed, 4 skipped; GATE OK; POLICY CHECKS OK).
- 858b900b1 STATION.pass of 0155135a5 and the captures (records).
- e3c703837 output review round 1 inputs and outputs (three parts, RR-0975 item 2).
- 88c4a059a round 1 grounder file (Sonnet-Rule-O521) and TRIAGE.md (records).
- the closing commit (records only).

## Evidence
- STATION PASS 0155135a5 (run 0155135a5-20261208-184707: mobile-typecheck, mobile-tests and the suite rc=0).
- Red by reading, not run (RR-0975 item 1 for web; task-503 and task-518 deviation 4 form for phone): docs/reports/red-evidence/MF-126/summary-box-red.txt,
  corrected by card note (28 red by reading, 6 pass at HEAD). Both planned red steps were denied by the permission classifier and not retried.
- Review round 1: code-review lens in three parts (bound 120,000 default; 90,931, 91,188 and 13,387 input characters over a 192,508-character diff),
  14 findings; grounder Sonnet-Rule-O521: 7 CONFIRMED (LOW 5, NIT 2), all piled; 7 REJECTED; no fix commit.
- Captures (offline render of the admin preview page, Tailwind 4.2.4, headless Chromium): 1099 px no box; 1280 px box 320 px, 64 px gap, sticky at 24 px.

## Rulings used
RR-0864, RR-0867 item 3, RR-0794, RR-0871 (reading), RR-0922 item 2 (chevron), RR-0975 (web red by reading; three review parts), RR-0978 (BottomSheetScrollView joins the phone report host list, fe.46).

## Refusals during the lane (verbatim)
1. lane-guard: "BLOCKED by lane-guard B1: command text carries a forbidden name written whole (vit...est); PROTOCOL.md:41."
2. Classifier on the phone red run: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]."
3. Classifier on the web red step: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Destructive or Unwanted Actions]."
4. The first C1 attempt was refused by the pre-commit related run (renderer pin re-measure; C-8m BuildAnimation.tsx table); fixed by the planned re-pin and the route grounder's ruling (BuildAnimation.tsx joined the Files line by card note).

## UNVERIFIED
- The 375 px phone sheet check on a device or simulator (long-list scroll, swipe-down close).
- The captures are offline, not the signed-in admin preview; the 768 px document width at 375 px in that page is unexplained (the same with the box removed).
- Acceptance 6 (canaries e and f are db canaries, not run in a lane) and acceptance 7's "went red" (by reading, not run) are left open on the card.
