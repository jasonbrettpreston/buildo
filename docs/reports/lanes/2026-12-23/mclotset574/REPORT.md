# REPORT — lane mclotset574 (task-574, MF-161, ADOPT.LOTSET), 2026-12-23

Branch wf2/mclotset574 (launch head 488059648).

## What the operator will see (on the phone, once folded and pushed)
- The loading animation draws the lot it is for: a corner lot shows the corner city (the lot at the block's east end, the side street, the two
  interior-side neighbours, the block glow 15 lots west); a lot that backs onto a lane shows the lane strip. An unknown corner or lane draws interior,
  no lane. Mock setting to compare: report-phone-v34.html?report&ld=1&lot=c&lane=1 (and lot=i, lane=0).
- The loader's neighbours are one storey with the higher roof (west 2.4 m, east 2.2 m rise), on both lots, as the mock.
- The loader's counter samples for Options 1, 2 and 4 read 2,123, 2,123 and 3,165 sq ft (were 3,184), the mock loader's own numbers; others unchanged.
- The loader always plays storeys 2 before the page (no storeys input).
- Nothing else on the report page changes: the page view gains scenes (corner, lane, storeys, roof per option) for card 575; no phone code reads it yet.

## Commits (wf2/mclotset574)
- 37cacb439 C0 prereg-MF-161-1, panel record, review context (Files line widened, GROUNDER-FILES-1)
- 5c1605402 C1 the checked view carries lot {corner, lane} through the centreline stamp; phone schemas
- 72953b2ac C2 one resolver (pictures.ts sceneFactsOf), the lane column path, page.scenes (customer-report-read re-pins, GROUNDER-FILES-2)
- b84fdc93d C3 loader engine per lot (engineFor, neighboursFor, loaderNeighbours, cityLayer(corner), glowXOf, LOADER_ROWS, loader.parity.json)
- c5a3ad31b C3b consumer registry + Target Files lines of specs 55 and 62 (GROUNDER-FILES-3)
- 827d81c0d C4 the phone loader draws its lot (buildFrame, BuildAnimation lot prop, host lot={checked.lot}); samples re-pinned (GROUNDER-FILES-4)
- 43da2202e C5 six-lots.json, every triple pairs, sets lots (132) and triples (12), dev harness override (GROUNDER-HARNESS-5), mirror test
- 2ec408430 C6 the A19 standard and Spec 99 notes, T25
- f8157dc47 red evidence trimmed (GROUNDER-SIZE-6)

## Size: C1 91,301; C2 149,706; C6 270,330 -> trim 265,745 (stop 265,000; over by 745, ruled E2, went on)
## Tests: T1-T38 (prereg); each red before its change on the parent code or with plants for guards (docs/reports/red-evidence/MF-161/). Mobile suite 1711/1711; engine parity: the four loader keys equal the v34 LE at first run.
- eff78a9a2 M2 set triples evidence (GROUNDER-COMPARE-7)
- 5bc9c88d0 C7 the comparison sends no override to the pages that carry no lot (GROUNDER-HARNESS-8; T39-T41)
- 6ca1c32a3 C8 the renovation sections read from the page table; two re-pins the station found (GROUNDER-STATION-9)
- 3dd258191 M2 set lots and state slow evidence
- 5a399082a lane records (checklist, current checks, STATION.pass, the rulings)

## Station: PASS on 3dd258191 (STATION.pass). Earlier: 5bc9c88d0 FAIL (option-literal scan, buildFrame.property; fixed in C8); 6ca1c32a3 suite green but refused (the lane wrote an evidence file during the run).
## Review size: 289,675 bytes (in-out-single.txt at 5a399082a) against the 265,000 stop and the 350,000 bound (mcadopt-standard.md:38); over the stop, ruled under E2 by GROUNDER-SIZE-6 (the lane goes on).
## M2 comparison (mock v34, drawnSha 1fe6a22b)
- Set triples (the twelve Storeys x Lot x Lane): 120 pairs passed; every triple pairs; for each option the twelve layouts fail the same key set, so no open row depends on storeys, lot or lane.
- Set lots: 1320 pairs passed; lotDependentLayouts 0 for all 10 drawn options; the 60 nf rows per option read "measured, no override applied (page carries none)".
- State slow: 120 pairs passed.
- Open rows are report-page and state-screen groups this card does not draw. Owners: task-566 and task-579 (option and sheet groups, tap-size rows), task-567 (concepts at the baseline, bubble), task-575 (concepts at lot c, lane 1 or storeys not 2), task-565 (report back). The nf miss-screen rows (miss text, note, back to search) have no owner on record: a question for the orchestrator.
- Not proven: that the open counts equal the base's (no before-run).
## Newly visible on the phone
The report's loading animation draws the customer's own lot: a corner lot shows the corner city with its neighbours and the glow on the lot; a lot on a laneway shows the lane strip; the counter samples follow the mock (2,123 / 2,123 / 2,198 / 3,165 ...). Compare with report-phone-v34.html?report&ld=1&lot=c&lane=1 (also lot=c alone, lane=1 alone, and the interior lot).
## OWED / UNVERIFIED
- Nothing seen on a device.
- Release-build frame-rate run on the phone (90_mobile_engineering_protocol.md:112 pass mark: 30 frames a second, no stall over 100 ms; card C4): owed to the operator's phone walk. Steps: (1) a Release build on the paired iPhone from the folded board (the task-499 step M form, e.g. expo run:ios with the Release configuration on the device); (2) open a report for a never-opened corner lot (on a laneway if one is to hand) and for a never-opened interior lot; (3) watch the loading story to its closing with the performance monitor on and note the lowest frame rate and any stall; (4) compare the drawing with the mock settings above.
- Plan hash re-grounding after the Files-line widenings (C0, C2, C3b, C4, C8): owed to the orchestrator via the close tool's route.
- Question for the orchestrator: who owns the nf miss-screen rows in the comparison (task-565 ADOPT.SHELL or a later state-screens card).
