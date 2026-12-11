# REPORT mcreport485 (task-485, MF-130)
STATUS: BUILT (closed in session 9; output review two rounds, round 2 all LOW/NIT piled; no third round)

Commits (wf2/mcreport485): a92783f26 C0; 165754ba6, 81c1b848f, e3aadd231 C2; 29b5ba5cb pin (STATION PASS); f7d97c348 C4 part A (STATION PASS);
ba490cb54 C3 part A red redone (ruling 8); 2e0dc9798 C4 phone part (STATION FAIL); 0d2eb3b4a fix (station not run, lock held).
Session 4: 9654d94ba ruling 6 server half (red docs/reports/red-evidence/MF-130/c4-r6-red.txt); 8d51dcfc6 rulings 1 and 2 admin help words (red c4-r12-red.txt);
0794f0c91 web drawing (red c4-web-red.txt; STATION FAIL: mobile-tests reportScreens.golden REPORT_COLOURS 40 vs 43); 2bb73e205 fix: the three stage colours
into @theme, theme.generated.json input_sha only (Files line + by orchestrator decision), phone colour count 43: STATION PASS
(~/Buildo-scratch/push-station/pass/2bb73e205907d257cbcf38895fd508fc6413a7f4.pass; mcfront-proof.infra canaries a-d passed there, 17 tests).
72a826a28 page table (ruling 5; red c4-pt-red.txt) with the Spec 126, 114 and 99 notes (ruling 4); admin-report-preview-live.logic.test.ts on the Files
line by orchestrator decision (grounder ACCEPT, DEPARTURES-5), eight position entries. Station on 72a826a28: see NEXT.md.

Session 5: 2ba265a60 the render tool scripts/surfaces/report-pictures.ts with src/tests/surfaces/report-pictures-render.logic.test.ts (plan section 2a;
red docs/reports/red-evidence/MF-130/c4-render-red.txt by the stub method, 26 failed; green 26 passed in the hook related run). Is-it-current checks on
2ba265a60: emit-mobile-surfaces --check ok, generate-surface-registry --check clean, rule-lists page --check current. Station on 2ba265a60: NOT RUN (refused twice, SUITE.lock held by mctools539 since 22:44:44Z).
Tool run by the lane on every saved file in the tuner results folder (tuner sha256 106eeb8a; lane dir s5-tool-all-sets.out): files made for 16 report-frame
sets; STOP on the four interior 2- and 3-storey option sets of 2026-12-06 (row 7 names one storeys count; cleanOpt adds storeys.addition 2) and on the
double-encoded 4-storey desktop file (its -decoded copy runs); the 6 stage and animation sets refused.

Differences from the plan, for the output-review grounder (session 2's eight, as ruled by Sonnet-Depart-G485, then sessions 3 and 4):
1. Picture place a text field (ruling 1 CHANGE: help text listing every place, built 8d51dcfc6).
2. Delete sentence by kind in the list column (ruling 2 CHANGE: static confirm help reworded, 8d51dcfc6).
3. List words in report-images.json admin_words (ruling 3 ACCEPT).
4. Spec notes owed to a C4 commit (ruling 4 ACCEPT; landed 72a826a28).
5. Caption from lotview.caption (ruling 5 CHANGE: picture.caption with the number parts, built 72a826a28).
6. Desktop-only option shows nothing wide (ruling 6 CHANGE: built, 9654d94ba server half, 0794f0c91 web half).
7. ComputedLot.picture_facts typed through ReturnType (ruling 7 ACCEPT).
8. C3 part A red was typecheck-only (ruling 8 CHANGE: redone, ba490cb54).
9.-18. (s3) as listed in session 3 (BuildAnimation.tsx Files line; derived refs for the phone picture; picture_failed host state; Image className through
   cssInterop; badge only with a number part; glance tile empty colour is cellThumb's own; sheetRow class; expiry drop per render; four comment lines for the
   C3 part A red; reportScreens glance test re-pinned).
19. (s4) The rulings 1-2 commit 8d51dcfc6 said no admin golden moves; the ten admin_media_upload and admin_media_delete goldens carry content fingerprints,
   which moved; rewritten by the golden builder (surface-goldens buildGoldens) in 0794f0c91, where admin-media.golden first ran as related.
20. (s4) The plan's ViewImage gains only expires_at and desktop; ruling 6 also makes asset_id, alt and src optional, with the strict lookup schema taking the
   phone fields all three or none and at least one frame (superRefine).
21. (s4) The plan's "PictureImg in ReportPageToggles" carries the whole figure (img and caption), so a failed load removes both; the glance and box tiles
   use it with alt "" (the link text names the option) and no caption.
22. (s4) ReportView's Picture loses its fill form (no other user after the web drawing); its preview card and print-row form is unchanged.
23. (s4) The glance item drops its card border and padding (B5 .rc-gi) and its texts shrink (13/16, 15/20 from 768 px); the box rows keep the card look with a
   72 x 52 tile. The plan names only the tiles and the 3 columns.
24. (s4) The three stage stops landed first in a :root block (0794f0c91) to avoid theme.generated.json (off the Files line); grounder CHANGE
   (mcreport485-GROUNDER-DEPARTURES-4.txt) moved them into @theme with the file added by orchestrator decision (2bb73e205).
25. (s4) The MF-38 figure test counts figures inside the picture boxes (the tiles draw the same picture), changed after its red.

26. (s4) The number part takes brief B1 (the label's element id; the badge is the label's visible form), placed right after the label; A4 joins frames
   (the plan says only "A4 closed").
27. (s4) The page-table commit staged its generated outputs with a path-limited git add -A (docs/ scripts/ src/ mobile/__tests__/ backlog/), after a check
   that every changed path is on the Files line (tools/s4-files-check.mjs: 126 changed, 0 off).
28. (s4) The phone props goldens moved every o1 part index by 1; reportScreens.golden T2 and T3 and the task-532 title-row test were re-pinned (dated).

29. (s5) The render test's "no set header" input changed after its red (a header-less row line, not "1 | a", which the parser reads as a short row
   before it reaches the header check); the red line for that test was "Error: not built" on the stub either way. The evidence file names the test as staged.
30. (s5) parseSet also reads the header forms "Set N:" and the pasted "et:" (the first letter cut) that the saved files carry, and the tuner's own lot words
   "corner (tool sketch, …)"; the plan names "Set:" with "Not saved yet" only. A double-encoded file (Â·, Ã—) is not decoded: it stops on its first row.
31. (s5) The tuner's drawn roof and the gut job picture keys are read from the tuner page's own text (STOREY_SETS and RN_GUT lines) by the pure functions,
   not copied; the plan says the roof is read "from the roof piece STOREY_SETS names" and does not say how.
32. (s5) The PNG is a Chromium screenshot of the tuner's stillFile SVG drawn at 684x408 or 1424x640 on the tuner's paper #f4f1eb (the SVG's own ground
   rect); no sharp step. The manifest also records the Chromium version and whether the set header said Not saved yet.
33. (s5) A bare storeys number is read as the house count for every row; row 7 of the 2026-12-06 sets (saved before RR-0834 gave Option 7 a house control)
   therefore differs from cleanOpt and the tool stops on those four sets, as the plan's stop requires. Re-saving them in the tuner, or a ruling, is owed
   before the interior 2- and 3-storey Options 1 to 8 files can be made.

Session 6: the live-database picture store test, run by the operator in his own terminal on 2ba265a60 (RR-1081 item 1; 19:10:31 to 19:11:25; output
~/Buildo-scratch/lanes-20261210/mcreport485/media-assets-db-run.out, 2015 lines, sha256 52e3c1d649b9cb787d7e3ec348d04c9915ae68523d5eb139994bb311d5ce5328).
Ruled by grounder Sonnet-Depart-G485 (~/Buildo-scratch/lanes-20261210/mcreport485-GROUNDER-DBRUN.txt; an orchestrator-launched ruling, not operator words):
- Met by line 1487: src/tests/db/media-assets.db.test.ts (8 tests) passed, arms (a) to (h).
- The command ran the whole live-database set (the package script's own filter plus the bare name as a second filter), on a fresh local container
  (target localhost:32769, migrations=0, 325 migration files applied). Totals: 5 files failed, 146 passed, 1 skipped; 8 tests failed, 1017 passed, 12 skipped.
- NOT VERIFIED: the run had no Storage tables, so arm (d) took its early return (media-assets.db.test.ts:127-130, "the bucket was NOT checked"); the
  surface-media bucket policies and the signer against real storage are not proved. A recorded gap, not a gate.
- The 8 failures in 5 other files (pricing-tables 3, compute-parcel-cost-estimates-violations 1, nearby-coa-reach-settings 1, proof-slice 2, the by-law
  resolution migration test 1) are outside the card and on task-303's dated note of 2026-12-09 (RR-1020).
- RR-1081 item 3: no pictures were uploaded in the admin picture library since 7 December, so the old-key count of 0 rows of 2026-12-07 stands.
Commit 2993d6f86 (records): docs/reports/red-evidence/MF-130/db-run-media-assets.txt (the command line, the target line, line 1487, the failing-file
lines and the totals, cut by script, naming the full file and its sha256; the whole output is too long for that folder's form) and the card note by the CLI.
Is-it-current checks on 2993d6f86: emit-mobile-surfaces --check ok (8 surfaces, 55 goldens); generate-surface-registry --check clean (182);
rule-lists page --check current. Station on 2993d6f86: STATION PASS (~/Buildo-scratch/push-station/pass/2993d6f8606fbf6d98e2d4a7205208a7a56d92ab.pass;
station-s6.out).
Output review round 1, commit f95381ba5: context-r6.md (backlog-brief.mjs); --review-diff task-485 at 2993d6f86: 90 files, 562,823 characters, nothing
exempt; lens-input cut it into 9 parts at the default bound (orchestrator size decision); the code-review lens once per part, bare command (run from the
board worktree's cwd with absolute paths, the review tool files identical by sha256 in both worktrees; the outputs' second line therefore names the input by
its absolute path). docs/reports/lanes/2026-12-10/mcreport485/: in-out-code-review-p1..p9, out-code-review-p1..p9, TASK, FINDINGS.md. 46 findings: HIGH 2
(p5#1, p7#1), MED 16, LOW 25, NIT 3. Untriaged: grounder owed.

Not verified: media-assets.db arm (d)'s bucket check and the signer against a real storage stack (the operator run had no Storage tables); expo-image on a
device; the web drawing in a real browser at 375, 768 and 1100 px (jsdom classes only); the PNGs were looked at for one file only (Option 3, corner,
2 storeys, phone); no grounder or close yet.

Session 7: round 1 grounder Sonnet-Out-G485 (46 findings: 26 CONFIRMED = 1 MED, 22 LOW, 3 NIT; 20 REJECTED).
- e3de79dff records: GROUNDER.md placed by rule-lists.mjs save-report (rc 0, every cite re-checked) + TRIAGE.md (25 LOW/NIT piled, reasons 30+ chars).
  Its message miscounts the CONFIRMED as 21 LOW and 4 NIT; corrected in 574db3e8f's message.
- 574db3e8f fix out-code-review-p5#1: web_landing.sample.json illustrative.options o4..o8 each gain "number" (4..8), the way label and title are filled; the
  sample regenerated by scripts/surfaces/report-page-capture.ts (45 page goldens, 1 changed: the sample; --check current; fingerprint unchanged).
  Red: docs/reports/red-evidence/MF-130/s7-p5-1-red.txt (hook exit 1, 1 failed / 144 passed; o4 had content option.o1.number text 1). Green: 145 passed.
  Is-it-current on 574db3e8f: emit-mobile-surfaces ok, surface registry clean (182), rule-lists page current.
- --outcomes on 574db3e8f: 26 ids checked; only "p5#1 no outcome line"; no cite refused (the cited line report-page-capture.ts:100 is untouched).
- Station on 574db3e8f: STATION PASS (~/Buildo-scratch/push-station/pass/574db3e8f6f697ec566d97190219614c402b5642.pass).
- ac3b41701 records: STATION.pass in the lane folder, TRIAGE line "out-code-review-p5#1 fixed:574db3e8f ...web_landing.sample.json"; --outcomes then: 26 ids, none refused.
- 3ddbebc1a output review round 2: context-r7.md; --review-diff at ac3b41701 (91 files, 567,343 chars, nothing exempt); 9 parts; one bare lens call per part.
  39 findings: p1 LOW1; p2 MED2 LOW2 NIT2; p3 LOW3 NIT1; p4 MED1 LOW3 NIT1; p5 MED1 LOW6 NIT1; p6 MED2 LOW5; p7 MED1 LOW2 NIT1; p8 MED1 LOW1 NIT2; p9 0.
34. (s7) Fix source: the sample's illustrative input, not the generator's clone(). It matches how label and title are filled, and the generator
    scripts/surfaces/report-page-capture.ts is not on the Files line. A filled part carries text and no content key, so the o4..o8 number parts have no
    content key (o1..o3 keep option.oN.number). The red test therefore asserts text N and content absent-or-own (option.oN.number), not content on all eight
    as the orchestrator's wording asked. Round 2 p5#7 (LOW) raises exactly this.
35. (s7) Round 2 part 3's first run ended with no VERDICT line; the commit gate refused it as a failed run; it was run once more (one extra call).
36. (s7) Round 2 part 9's output labels its five items "LOW severity=MED", "LOW severity=LOW", "NIT severity=NIT" instead of BUG or DEFER; the findings tool
    lists 0 for it, so one MED, two LOW and two NIT there go unlisted and unruled. Not edited, not re-run: for the orchestrator.

Not verified (s7 adds): the landing page in a browser with the new numbers (the badge is the text of the number part; jsdom/unit only).

Session 8 (records only; no code or test change):
37. (s8) The grounder prompt tool refused round 2 at 3ddbebc1a: "task-485: out-code-review-p4.txt: finding lines altered or unparsable (the strict
    reading counts 5 BUG/DEFER lines, a loose reading 6): restore the review tool's own output" / "re-run that lens with the review tool on the unchanged
    input before the grounder (orchestrator item 41)". Part 4's first output opened with a prose line "BUG severity check first ..." (loose count only);
    part 9's first output labelled items "LOW severity=MED" etc. (0 listed). By the tool's named remedy, both re-run once each, bare, on the committed
    inputs with context-r7.md and the five sections (dry run first: part 4 prompt_sha256 a23098ef matched round 2). No output edited. Both parse first time
    (strict = loose in all nine parts, one VERDICT each). Replaced first outputs: r2-replaced/out-code-review-p4.run1.txt, -p9.run1.txt (part 3's s7
    first output was not kept). Grounder prompt tool then rc 0: GROUNDER-OUT-PROMPT-r2.md (25,530 bytes).
    Commit 4f7981e29 (out-code-review-p4/p9, FINDINGS.md, card note by the CLI). Round 2 now 45 findings: MED 10, LOW 26, NIT 9:
    p1 LOW1; p2 MED2 LOW2 NIT2; p3 LOW3 NIT1; p4 MED3 LOW3 NIT1; p5 MED1 LOW6 NIT1; p6 MED2 LOW5; p7 MED1 LOW2 NIT1; p8 MED1 LOW1 NIT2; p9 LOW3 NIT1.

Session 9 (the close; records only, no code or test change):
- 1a54bfcb9 the round 1 Final Summary line, through the card tool; the round 1 files as committed at ac3b41701 are kept outside the folder:
  GROUNDER-round1-as-committed-574db3e8f.md (sha256 f2d5e685a257...) and TRIAGE-round1-as-committed-574db3e8f.md (sha256 b6c3d860f32e...) in this lane folder.
  "Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder <those paths> (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f)".
  No MED line on the round 1 line: the two-round precedents (task-538 06147b5ca, task-97 46b70f48f) list none; the close check asks MED lines of the last round only.
- c7c7ee983 the round 2 GROUNDER.md (Sonnet-Out-G485, ruled at 4f7981e29) placed unedited by rule-lists.mjs save-report (rc 0, 16773 bytes, every cite re-checked;
  byte-identical to GROUNDER-r2.md) and TRIAGE.md with the grounder's 25 pile lines word for word; check-lane-close.mjs --outcomes: checked 25 ids.
  Round 2: 45 verdicts, 25 CONFIRMED (16 LOW, 9 NIT), 20 REJECTED, 0 CONFLICT; the round 1 fix as landed ruled acceptable (p5#7 REJECTED).
- The closing commit: status BUILT, the references (REPORT.md, TRIAGE.md, GROUNDER.md), the Final Summary (what landed, round 1 line, round 2 line),
  the session 9 evidence note, AC#1, #3, #9, #10 and DoD#1-#6, #8, #10 ticked; AC#2, #4, #5, #6, #7, #8, #11 and DoD#7, #9 open (reasons in the note).

Not verified at the close: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and
the landing sample in a real browser; the four interior option sets of 2026-12-06, which the picture tool cannot render until the operator re-saves them.
