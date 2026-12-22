Grounder: reviewer-558-out
Lane: mcadoptstd
Form: single
Reviewed: 178eb9ef018ea35279d8ce1d3159a96386503536
Diff-sha256: 459a9c6b45278d7d831d60a8c40b79d51f47b2a984cf28aba52b84d95a1d0e5a
Findings: 5
Dropped after verifying: 5

review#1 CONFIRMED docs/specs/02-web-admin/mcadopt-standard.md:71 "once ADOPT.GEN-1 has landed gate RS-13" [LOW because the standard names ADOPT.COMPARE (line 14), ADOPT.GEN-1 and RS-13 (line 71), o6 (line 20) and card 1 (line 70), and none is defined anywhere in the repo (grep of docs/specs, scripts and src finds them only in this file); they resolve only in scratch plan files a builder is told not to rely on. Fold: task or pile; an adoption card or the first McAdopt card should define them or the file should cite where they are defined]
review#2 CONFIRMED docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:70 "the lock is built by the first McAdopt engine card and is to allow exactly the engine core of the named mock and nothing else" [LOW because no cited ruling holds this sentence: RR-1278 and RR-1281 rule the engine-core dated note, and the first-card test is the orchestrator reading under RR-1281, not a ruling; the sentence sits inside a dated note whose lead-in names rulings, so it reads as ruled. Landed as the plan wrote it (plan 3d), so not a lane slip. Fold: wontfix with a line naming it as a plan statement, or reword it as pending]
review#3 CONFIRMED src/tests/surfaces/handbook-rule-map.logic.test.ts:306 "Status: OWED · lock owed: ${lock}(?: · \\+\\d+ dated notes?)?$" [NIT because the C3 widening keeps its guard (an OWED line still cannot hold Enforced by, and only the generator suffix form is admitted, unlike the RULED branch at :304 which takes any text), and the generator does print plural (25 handbook lines read +N dated notes); the residue is that \d+ accepts any count, so a wrong note count on an OWED line is not caught here. Fold: wontfix, the note count is not this lock's concern]
review#4 CONFIRMED src/tests/surfaces/handbook-rule-map.logic.test.ts:305 "an OWED row may carry dated notes, so the generator note-count suffix is allowed" [LOW because the plan text still says this test is not changed (the not-changed reader entry for handbook-rule-map.logic.test.ts, with only fe.02 pinned); the 2026-12-22 note added later names the miss but the earlier sentence is not marked replaced, and the Files line and :300 list now disagree with that entry. Fold: fixed by a Replace, quoted, on the card]
review#5 CONFIRMED scripts/analysis/bylaw-validation/coa-expected/prereg-MF-146-1.json:21 "Implementation Plan PLAN-558-v3" [LOW because the plan premise (fix 6: no McFrontend surface path staged, so no prereg or panel record) no longer holds after C3; a prereg (round 287) and panel record MF-146 landed that the plan text does not hold. They follow the route ruling, whose own text marks the hook need UNVERIFIED; I could not confirm what the hook demands. Fold: wontfix, records only, once the plan note says so]

## Dropped
docs/specs/00-architecture/137_mcqueue.md:241 Trap 15 is 306 characters, under the 320 cap, carries path:line sources that exist (MORNING-DECISIONS.md:6985 and :6991 read as RR-1280 and RR-1281 verbatim lines), and equals plan 3b exactly.
docs/specs/02-web-admin/126_maxbld_surface_standard.md:79 The dated note is appended on the same line, no line moved, and equals plan 3c exactly; its cites (MORNING-DECISIONS.md:6974, :6991) read as quoted.
docs/specs/00-architecture/00_system_map.md:113 The regenerated row for the new file is one line, sorted last in Web Admin as plan section 4 says, status ACTIVE.
docs/specs/02-web-admin/136_mcfrontend_handbook.md:176 Regenerated line reads +1 dated note and is the only handbook line changed, as the plan states; the Rules rendered count is untouched.
src/tests/backlog/rule-lists.logic.test.ts:1326 The re-pin to 15 equals plan 3e, and the saved C1 refused run shows FP1 failing before the trap landed.

## Validation
- plan: read card plan sections 3a to 3e and 4; compared by text the new file (docs/specs/02-web-admin/mcadopt-standard.md:1-75) with the plan 3a block, and the 137:241, 126:79 and 135:70 lines with the 3b to 3d blocks: all four identical; section 4 generator lines match 136:176 and the map row at 00_system_map.md:113
- findings: read mcadopt-standard.md in full and checked each cite: fe.05/06/18/34/36/39/47/54 at 136:46-193, Spec 126 items 4, 6, 8 at :75, :77, :79, RR headings 1198 to 1281 in MORNING-DECISIONS.md (RR-1198 at :6500 holds the 200 percent cut text; RR-1263, RR-1266, RR-1272, RR-1274, RR-1278 and RR-1281 lines match their uses); report-schema.mjs:25 and report-page.json exist; acceptance 1 duplicate search found the text only in the file and plan records
- descriptors: none
- milestone: none
- exploit: read generate-surface-handbook.mjs:43 and :146 and the C-T3 test at handbook-rule-map.logic.test.ts:304-306 to judge the widened OWED pattern (an OWED line with Enforced by still fails); one Bash command of mine wrote an empty scratch file /tmp/x by a redirect in a read-only run, content nothing from the repo; not checked: the hooks and panel rules for src/tests/surfaces (UNVERIFIED), the prereg expected_totals figures (UNVERIFIED)
- red-green: read red-C1.out (refused attempt, FP1 failing, 15 traps) and the commit list 8595c83b9, da7dfcf4d, 069872285, 3bf3cdbbc; C3 red was the station on da7dfcf4d per the route ruling, not read as a run; green not run by me (read-only), UNVERIFIED
