Seat: integration
Head: edcb6144eed7bf4a79c1168e7ffa2f5a77e1e901
Plan: task-562 at edcb6144eed7bf4a79c1168e7ffa2f5a77e1e901 (PLAN-562-v3)

Method. I read PLAN-562-v3 whole, the card (Files line and ACs), A4-FOLLOWUP-RULING, and the scope ruling's S2, S5, S10 and S11. I read the fresh `plan-readers --task task-562` output, 1,065 lines. It matches the plan's section 9 plus the mcadopt-cards reader. Everything below is read-only, with no test run.

Backward, held with no finding:
- All 10 importers and 9 tests of buildScene.ts and buildAnimation.ts are in plan section 9 as "not changed", and the reasons check out.
- I opened the "not changed" tests that count, pin or list things:
  - buildFrame.logic and buildAnimation.behaviour read buildFrame.ts and BuildAnimation.tsx text only (buildFrame.logic:143, buildAnimation.behaviour:169).
  - build-animation-content reads named keys (:18-23), no export count.
  - buildFrame.property pins `BUILD_STOPS` length 8 (:67), which is the old table.
  - surface-conformance walks src and mobile but pins no file count (:366-368). Its [19, 8, 37] pin counts bindings modules, not files.
  - spec-notes-1b reads from its marker to the end of line (:21-40). Neither 126:79 nor 135:70 holds that marker.
  - rules-acc-notes windows start at the task-387 marker. Neither line holds it.
  - mcadopt-cards.logic reads card text and the standard path only (:1-80).
  - non-null-assertion-comment has no `buildScene.ts` row in its table (:34-42 onward), so the port needs no pin row.
  - The mobile jest preset matches `.js` and `.ts` only under `__tests__`, so JSON frames are not run as tests.
- buildScene.logic S9 (:146-158) is the only test that reads buildScene.ts source, and the plan re-pins it (P1).
- I read FLIP_PENDING (register-locks-resolve:33, :48-80, :203-211) and C-T2/C-T3 (handbook-rule-map:259-300).
  - P2 and P3 are the right and sufficient edits. C-T2's `BUILT_BY_367` branch (:285-288) accepts a tracked OWED lock that is on FLIP_PENDING.
  - C-T3's floor counts RULED rows only (:297-300).
  - register-locks-resolve's STANDIN cases (:165-166, :209-210) keep passing once FE-48 is on the list.
- Both test paths are on the Files line, as D-1 says.
- Spec 135:70 and the handbook:
  - cite-parse `locksOf` takes backticked paths only (:63-72), and `lastCell` splits on " | ". The note text has neither.
  - The generator counts `Dated note` per row (generate-surface-handbook:146), so the handbook line goes from +1 to +2.
  - The rule map carries no note text (surface-rule-map.json:846-856).
- I re-hashed the v32 page and the six pinned files against the plan. All match.
- The plan's cites for the standard (line 11 holds the "Only the engine core" paragraph), buildScene.ts:11, FLIP_PENDING:33 and BUILT_BY_367:263 are true at this head.
- The reno hook names in the plan match the engine's read sites (`CFG.reno.*`, `RENO.*` in v29-engine.js).
- I found no reader of what this card moves beyond the plan's list.

### integration#1 MED (mine): The engine files keep an `@/` import, but task-563's web landing runs in the Next tree where `@/` means `src/`.
- Plan 3.1:104 keeps `@/constants/buildAnimation` as buildScene.ts's only import, and the new files follow it.
- tsconfig.json:22-24 maps `@/*` to `./src/*`, and tsconfig.json:27 excludes `mobile`. `mobile/src/constants/buildAnimation.ts` therefore does not resolve from the web.
- The existing web-shared mobile module uses no imports at all (parcelSearchCore.ts:5-8, "NO imports", read by relative path at SearchBinding.tsx:36-38). The current web engine is a separate copy for the same reason (sampleScene.ts:5-9).
- task-563 builds "the loader and web landing run on the one engine" and deletes sampleScene.ts. It must therefore edit the import line of buildScene.ts, buildSections.ts and conceptFit.ts, and the vi.mock aliases that root tests use (build-animation-content:15-16, buildFrame.property:18-19).
- Change asked: use a relative import of `../constants/buildAnimation` in the three engine files from the start. buildScene.ts's import block is already edited here, and the vi.mock redirects resolve to the same file. Or add a line in section 8 saying task-563 owns the import switch.

### integration#2 MED (mine): The FE-48 lock scans `scripts` and the record file for marker strings, and later cards' own records and ports will carry them.
- Plan 3.7:218-225 scans mobile/src, mobile/app, src and scripts, and bars the markers `MKLA`, `MKBP`, `ADOPT INTO:`, `V33T` and others.
- The "checked absent at head" claim (3.7:228) holds. `git grep` for them over those roots finds nothing now.
- The C0 prereg lands under `scripts/analysis/bylaw-validation/coa-expected/` (plan 6:296-301). Plan section 1 itself quotes the mock's "ADOPT INTO:" header (:48), and section 3.1 names MKLA. A prereg or later card record that copies those words turns the lock red in the real-tree case at C4. The same holds for the prereg of task-568, which ports v29-look.js (MKLA) and the sheets (MKBP) (plan 8:323-328).
- engine-port-record.json sits in mobile/src, which is scanned. Its `scope` and `spliceRule` text (3.4:154-161) must avoid the markers too, and the plan does not say so.
- Change asked, either:
  - exclude the records folder `scripts/analysis/bylaw-validation/coa-expected/` from the scan, and say the record's text avoids the markers; or
  - state in sections 6 and 8 that the C0 prereg and the record avoid the markers, and that task-563 and task-568 must rename mock identifiers such as MKLA and MKBP when they port.
- Run the real-tree case at C0 as well.

### integration#3 MED (mine): The fit result has no stated way to reach the sections, so task-568 must invent the seam.
- Plan 3.5:166-171 gives `conceptFit(concept, maxBuild, rules)` returning `{ fitted_m2, scale, elements }`. The type of `concept` is not named, and `scale` has no stated unit or target.
- makeSections takes a fixed `ConceptData` (3.3:142-143), and compile reads only that data (v29-parts.js:56, :58, :65). Nothing takes `scale` or `elements` as input.
- The rule element keys are deck, porch, steps, gutter, parapet and cornice (3.5:168). The v33 part names are parapet, cornice, roofdeck, gable, gutter, wgroup, steps, porch and deck (3.3:136). No mapping is given for `roofdeck`, `gable` or `wgroup`, or for which parts count as "deck".
- Change asked: in 3.5, type `concept` as `ConceptData` or a named size subset of it. Define what `scale` multiplies and whether `elements` lists parts to drop, resize or keep. Give the mapping from part name to element key. Say who builds the fitted `ConceptData`: this card, as a pure function with a frame, or task-568 as the first caller.

### integration#4 MED (mine): No type or frame joins `compile()` output to `makeEngine` config, so task-568 may have to rework the typed `EngineConfig` or the sections return type.
- Build it builds its engine from a concept as `MKENG({ piv, garden, lot, plinth, trees, materials: MATS, skins, rows(S) })` (v29-look.js:76), fed by `compile()`'s K and skins and the sections MAT (v29-look.js:73; v29-parts.js:66-68, :80).
- This card types the whole factory (3.1:96-101) but frames only the default and garden front/back instances (3.1:100). The sections frames cover `compile()` alone (3.6:184). The shape of `compile()` output against `EngineConfig` is checked nowhere.
- Change asked: add one typed join to this card. It is a compile-time-checked fixture feeding `compile()`'s K and skins into a `makeEngine` config, plus one scene frame from that instance. Or name it in section 8 as task-568's first frame and state which type may change.

### integration#5 MED (mine): Each frames file names one mock file, but its frames depend on several pinned files, so a change to the others goes undetected.
- Plan 3.6:178 gives `mock: { name, version, sha256 }` as a single entry, and the test checks that entry only (3.6:209).
- The scene frames also depend on motion (rowFix, liftH and ease: v29-engine.js:725, :765-815) and on the settings `grow`. The sections frames depend on v29-parts, v33-parts, the build-v33 splice and the settings stone numbers. The generator already loads all of them (3.6:193-194).
- task-563 will change the motion entry's `scope` in the record.
- Change asked: make `mock` a `mocks[]` list of role names, with the test checking every listed role's sha against its record entry. Then a re-pin of any one pinned file is caught, and task-563's motion frames add one list instead of reshaping the file.

### integration#6 LOW (mine): The record's `portedTo` format and the lock's use of `ALLOWED` are unstated.
- Plan 3.4:155-161 writes `portedTo` as prose ("to buildScene.ts and buildAnimation.ts"). 3.7:217 reads `ALLOWED` from `files[].portedTo` at run time but never says what the lock does with it.
- Change asked: fix `portedTo` as an array of repo-relative paths. State the lock's rule, for example that every barred-path exception and every ported file must be in `ALLOWED`, and that a missing file fails. Then task-563 and task-568 only append to the record.

Forward fit, held with no finding:
- The factory's config and reno hooks match the mock's read sites (v29-engine.js `CFG.*` and `CFG.reno.*`).
- ENGINE_MOTION, growU, restsOn and PV are exported once from this card for task-563 to import, and PA stays with task-563.
- `ConceptData.style` suits task-567's p<position>-<style> naming.
- task-564, task-565, task-566, task-567, task-569, task-560 and task-561 read none of what this card moves.
- The Spec 126/135/136 notes and the standard note touch only their own line ends.

Part shaped only for this card: S9 and S9b with the region markers (task-563 merges them, as ruled), and the old-code-beside-port arrangement (S3, undo with task-563).

UNVERIFIED:
- UNVERIFIED: that the TS port is bit-equal to the mock in node, and that the pinned mock files load in a vm with only three motion functions exposed. I ran no code, and the plan's L1 step settles it.
- UNVERIFIED: how task-563 will resolve the web landing's import of mobile engine files. The plan, the card and my reading give no answer (finding 1).
- UNVERIFIED: whether the prereg schema holds free quotes of mock text (finding 2). I did not read prereg-MF-146-1.json beyond the `git grep` result.
- UNVERIFIED: the fit's `scale` and `elements` semantics. The mock has no fit function, and I read no operator rule (finding 3).
- UNVERIFIED: the Hermes and web bundle results, and whether the FE-48 flip needs a fresh ruling. Both are already marked in the plan.

STATUS: complete