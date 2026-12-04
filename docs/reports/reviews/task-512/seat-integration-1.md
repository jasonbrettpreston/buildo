Integration seat findings for PLAN-512-v1. Read-only. Nothing was run or written.

Note on the head: the worktree is at fd5ad1186, four commits past the plan's e30faaca3. `git diff --stat e30faaca3 HEAD` over mobile, scripts/surfaces, the surface fixtures and docs/reports/generated is empty, so the plan's cites still hold.

**1. File-list check (readers of what the plan moves)**

PageTableBinding (`mobile/src/components/surfaces/PageTableBinding.tsx`):
- It has 4 callers: OpeningBinding.tsx, WallBinding.tsx, AccountBinding.tsx and SemiQuestionBinding.tsx.
  - The wall, account and semi golden tests are unedited, as the plan says. The optional fields are absent there.
- `pageProps` is the only export (`scripts/surfaces/_schema/bindings.json:21`). No new export is added, so bindings.json stays unedited. Correct.
- `scripts/surfaces/screen-checks.mjs:456-480` (pageCallers, pageStrays) counts callers by a `pageProps(` match, so it does not move.
- `src/tests/surfaces/page-arm.logic.test.ts:92` copies the builder into a temp tree and expects 4 screens. Unedited. Correct.
- `mobile/__tests__/pageTable.logic.test.ts` (PageStyles at :17 and :156) is on the Files line.
- `src/tests/surfaces/surface-conformance.logic.test.ts:430` (counts 19/8/37) and `:874` (module list): no module or mount is added, so correctly unedited.
- `PageStyles` and `barTitle` are read by no spec and no other test.

AUTH_PAGE and `authPage.ts`:
- Readers are `mobile/__tests__/daylightApp.test.ts:93-115`, plus sign-in.tsx, sign-up.tsx, confirm.tsx, PhoneInputField, GoogleSignInButton and AccountLinkingSheet.
  - daylightApp.test.ts requires authPage.ts to import nothing (:97-98), to hold no dark token, and to keep `AUTH_PAGE.wordmark` and `AUTH_PAGE.tagline`. It is correctly unedited.
  - `docs/specs/03-mobile/93_mobile_auth.md` also names authPage. Not on the Files line, and nothing pins it. Fine.
- `OpeningBinding.tsx` imports `lotMap.ts` but not `authPage.ts`. See integration#4.

Opening binding and its readers:
- `mobile/__tests__/openingScreens.golden.test.ts` is on the line.
- `mobile/__tests__/maxbldAppGate.behaviour.test.tsx:78-86` renders the Opening and checks the texts MaxBLD, Lot Intelligence and Connecting… by `getByText`. It is not on the line and stays green, because the texts and test IDs are unchanged.
- `mobile/__tests__/accountScreens.golden.test.ts`, `authGate.test.ts` and `routerTelemetry.test.ts` match `MaxbldAppGate` or `parcel-opening` and are untouched.
- `MaxbldAppGate.tsx:125` is the only caller of `openingProps`.
- `scripts/surfaces/_schema/auth-class-parity-exceptions.json:90` names `mobile_parcel_opening`. It does not move.
- `converted-surfaces.json` and the `mobile_parcel_opening` descriptor do not move, because the descriptor text ("wordmark is plain text", :302) stays true.

The six Opening goldens, their writers and checkers:
- The 6 files in `src/tests/fixtures/surfaces/mobile_parcel_opening/` are loading, offline, error, empty, miss and unauthorized. All 6 move, because the wordmark and tagline classes change in every state. All 6 are on the Files line.
- Their writer and checker is `scripts/surfaces/opening-golden-capture.ts`, with `--write` and `--check` (:45-55). It is correctly unedited.
  - It reads the situations from `mobile/__tests__/fixtures/opening.situations.json`, which is correctly unedited.
- The goldens carry a sha16 fingerprint of the content and descriptor files only (:32-33), which do not change.
- The mobile copy `mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json` is on the line. Its writer is `scripts/surfaces/emit-mobile-surfaces.mjs:113-115`.
- Its checkers are `emit-mobile-surfaces.mjs --check` (GEN-STALE, GEN-HAND-EDIT, GEN-STRAY) and `src/tests/surfaces/mcfront-proof.infra.test.ts` (`rule-lists.json:19`).

`mobile/app.json`:
- It is on the line.
- `mobile/__tests__/appIcon.test.ts:32-57` reads icon, adaptiveIcon and the splash entry.
  - The old pin at :51-57 is exactly `{backgroundColor, resizeMode}`, and the plan re-pins it.
  - :34 pins the adaptive foreground at 1024 with no colour-type check. The new transparent file passes.
  - :75-78 are the plant tests. The "adaptive as icon" plant at :86-88 still needs the adaptive PNG to be RGBA (colour type 6). The new transparent one is.
- `mobile/__tests__/daylightApp.test.ts:74-79` reads the splash `backgroundColor` and runs a dark-token scan of app.json. The new `image` and `imageWidth` keys are not dark. Unedited, correct.
- `mobile/__tests__/nativeProjectConfig.test.ts:20-24` reads other keys. Unedited, correct.
- `appIcon.test.ts:90-98` plants `assets/splash-icon.png` as the Expo template. That file stays untouched, which is right.

Spec 117 readers:
- `docs/specs/00-architecture/117_maxbld_brand.md` is on the line.
- No test reads its prose. The `src/tests/surfaces/*` hits are SPEC LINK comments only.
- `docs/specs/00-architecture/00_system_map.md:21` lists 117 with `—` in the tests column. Backticked test names in a new note would feed the generator (`scripts/generate-system-map.mjs:~95-110`), which the plan already avoids.
- `scripts/analysis/rule-lists.json` has no 117 row, so `rule-lists-by-kind.md` does not move. This agrees with the plan.
- Spec 117 :24, :72 and :196 still say `#09090b` and "not designed yet". These are stale, but no check reads them. See integration#9.

Census, descriptor, and the two 127 pages:
- `scripts/surfaces/_schema/census/mobile-product.json` (row at :9884) and `overlay_account_linking_sheet.descriptor.json` (8 `sign-in.tsx` hits) are both on the line.
- The generator `scripts/violations/generate-surface-registry.mjs` reads the census shards (:63-65) and emits the descriptors, both 127 pages, `src/lib/surfaces/generated/surface-descriptor.d.ts` and `validate-descriptor.mjs` (:68-79).
- Its checkers are `generate-surface-registry.mjs --check` (`.husky/pre-commit:38`), `src/tests/surface-registry.infra.test.ts:112-116`, and the closed list in `scripts/analysis/gates/generated-docs.mjs:49,55`.
- No other test or generator names `overlay_account_linking_sheet`. The roadmap, backlog and handbook generators are unrelated.

MF-103 records:
- `prereg-MF-103-2.json` and `panels/MF-103.json` are on the line.
- Readers are `backlog-fold.mjs`, `mcbylaws/panel.mjs` and `src/tests/chat-rulings-register.logic.test.ts`. I did not open them (UNVERIFIED).

**2. Other lanes and branches**
- The task-499 lane branch `wf2/mcapp499` is at 88b8b03d4, with merge base `ca223b15d` against the board. The branch diff has 18 files.
  - They are BuildAnimation.tsx, `constants/buildAnimation.ts`, `constants/reportPage.ts`, `lib/buildFrame.ts`, `lib/buildScene.ts`, 3 mobile tests, the buildFrame property test, prereg-MF-114-1, panel MF-114, lane reports, review contexts and its card.
  - None is on the task-512 Files line. This agrees with plan section 6.
- I also diffed every unmerged local branch against its merge base for the plan's exact paths. These were PageTableBinding, OpeningBinding, authPage.ts, app.json, mobile/assets, the census, the F10 descriptors, both 127 pages, Spec 117, the Opening fixtures, appIcon.test and the golden capture. No branch touches any of them.
- Task-510's card has "Files: (set at the plan stage)", so there is nothing to compare (UNVERIFIED).
- Task-503's Files line shares nothing with task-512's. It touches report-page and tracked-lots files, and not `mobile_parcel_opening`, the 127 pages or the census.
  - Task-503 does touch `mobile/src/generated/surfaces/mobile_tracked_lots.json` and `mobile_parcel_detail.json`. It could regenerate the 127 pages if it ever changes a descriptor. Today it lists none. I found no conflict, only ordering.

**3. Generated outputs and order**
- C1 is right. The goldens writer comes first, then the emit script, then `--check` on both. The order matters because the emit script copies the goldens.
- C3's `brand-images.ts --write` is a writer with no `--check`.
  - The committed-file check in the root test (corners, alpha, sha256) acts as its check.
  - But PNG bytes depend on the sharp and librsvg version. The test must not pin a byte hash of the new files. See integration#6.
- C4 is right: census edit, then the no-argument generator, then `--check`.
  - Its outputs also include `surface-descriptor.d.ts` and `validate-descriptor.mjs`. These should come out byte-identical. The plan should say so.

**4. Does the slice stay put? Yes.**
- `mobile/src/generated/surfaces/mobile_parcel_opening.json` is stamped with `input_sha` over `{surface, config, bounds?, content, page}` (`emit-mobile-surfaces.mjs:110-111`).
- `page` comes from static-page.json (:4192-4260), and `content` from the content file. The plan changes neither.
- So the slice does not move. The plan's claim holds.

**Findings**

integration#1 MED | `docs/reports/reviews/task-512/context-r1.md:133` | Plan section 1 C1 and :176-178. The plan puts the status offset (-mt-2, 24 to 16) on the Opening class table's `status` key. It lists only two new fields (`headings` by section id and `centre`) and neither covers the status. This works only because `loading` is the single status row in the Opening screen (static-page.json:4192-4260). It is also the one line the plan gives with no test.
  - Smallest change: add a pin in `openingScreens.golden.test.ts` that the loading `Text` node carries the new status class and the others do not change.

integration#2 MED | `docs/reports/reviews/task-512/context-r1.md:133-134` | The `wordmark` and `tagline` rows are unconditional and always drawn, and `headings` is by section id. A static table cannot differ between loading and the other states.
  - `OpeningBinding.tsx:41-54` has one STYLES. Plan section 1 C1 does say loading takes the centred styles, but not how: it needs two PageStyles tables, chosen by `s.kind`, as `openingProps` at :61-64 already switches flags.
  - Smallest change: say so in section 3 C1 (two tables, `LOADING_STYLES = {...STYLES, ...}`), and add that `centre` and `headings` are absent from the small table.

integration#3 LOW | `mobile/__tests__/maxbldAppGate.behaviour.test.tsx:78-86` | This test is not on the plan's Files line or in the section 5 "stay green unedited" list. It renders the Opening through `AppLayout` and asserts the three texts. It stays green, because the texts are unchanged.
  - Smallest change: add it to the section 5 list.

integration#4 LOW | `docs/reports/reviews/task-512/context-r1.md:204` | The P3 fallback moves the four keys into `lotMap.ts`. That file is not on the Files line. `src/tests/semi-question-design.logic.test.ts:148-153` reads `lotMap.ts` and the semi key list. Nothing refuses the import today (UNVERIFIED), and `OpeningBinding.tsx` has no `authPage` import yet.
  - Smallest change: if P3 is built, add `lotMap.ts` to the Files line and name that test as a reader.

integration#5 LOW | `docs/reports/reviews/task-512/context-r1.md:174` | C4 says "Run generate-surface-registry.mjs for the descriptor and the two 127 pages". The generator also writes `src/lib/surfaces/generated/surface-descriptor.d.ts` and `validate-descriptor.mjs` (`generate-surface-registry.mjs:68-79`).
  - Smallest change: add "the two generated type and validator files stay byte-identical (check with git status after the run)".

integration#6 MED | `docs/reports/reviews/task-512/context-r1.md:163-166` | Plan section 3 C3 pins the committed PNGs by decoding them with `node:zlib` (corners, alpha, "sha256 differs from the task-313 file"). That is sound.
  - But the plan gives `brand-images.ts --write` no `--check`, and it is not a generator in `generated-docs.mjs`, so a later sharp upgrade regenerates different bytes silently.
  - Smallest change: say the lane pins decoded pixel facts and never the new file's own hash. Also record the sharp version in the card note (0.34.5 per `package-lock.json`, as the plan cites).

integration#7 LOW | `docs/reports/reviews/task-512/context-r1.md:178` | The plan's reason for the slice not moving is correct, but it cites only `emit-mobile-surfaces.mjs:110-111`.
  - Smallest change: add `input_sha 11b54fb2e27106ad` from the slice's own `$comment`, so the lane can see "unchanged" by sight after `--write`.

integration#8 NIT | `docs/reports/reviews/task-512/context-r1.md:38` | The Files line lacks `mobile/__tests__/fixtures/opening.situations.json` and `scripts/surfaces/opening-golden-capture.ts`. Both are correctly unedited, since the situations do not change and the writer is unaltered. No action, only a confirmation.

integration#9 NIT | `docs/specs/00-architecture/117_maxbld_brand.md:24,72,196` | Three stale lines (the `#09090b` splash and the "Not designed yet" mark text) sit near the new §5 note. No check reads them.
  - Smallest change: none required. The plan's dated notes (prior text kept) are the right form.

integration#10 NIT | `docs/reports/reviews/task-512/context-r1.md:38` | The Files line carries `docs/reports/generated/127-*` and the descriptor as outputs of C4, which is correct. But `mobile_parcel_opening.descriptor.json` text ("the wordmark is plain text", :302) is still true after this card. No edit is needed, and the plan is right to leave it alone.

**Summary.** The plan's Files line is almost complete and correctly separates edited from unedited files. I found no reader of the moved props, class tables, goldens, app.json keys, census row or Spec 117 that the plan misses in a way that would turn a check red. The only unlisted reader of the Opening is `maxbldAppGate.behaviour.test.tsx`, which stays green (integration#3). No other lane or unmerged branch touches any plan path. Task-499's 18-file diff is disjoint, task-503 is disjoint, and task-510 has no Files line yet. The claim that `mobile_parcel_opening.json` does not move holds, since its inputs are unchanged. The regeneration order is right (goldens, then the mobile copy, then census, then the registry generator). The gaps are mostly wording: the status offset is not in the two new fields (integration#1), the two class tables for loading versus the rest are unstated (integration#2), the `lotMap.ts` fallback has a reader the plan does not list (integration#4), the PNG writer has no `--check` (integration#6), and the registry generator's two extra output files are unnamed (integration#5). UNVERIFIED: whether any conformance rule blocks `OpeningBinding` from importing `authPage.ts` (P3), the readers of the MF-103 prereg and panel files, the task-510 file set, and the write-mode behaviour of the registry generator, which I read only as far as its header and path constants.

STATUS: DONE
