PLAN ADDITION (web half) v2, task-480. Read-only: nothing was written and no test was run.

Tip read: 1c2a4b20c, wf2/board. Card 9 (task-474) is folded here. Rulings were read at their headings in MD: RR-0575, RR-0576, RR-0577, RR-0583, RR-0584, RR-0585, RR-0587, RR-0638, RR-0639. The grounder files were read: GROUNDER-PLAN.md, QUESTIONS-RULED.md.

Short names are PLAN-v2's, plus these:
- WSB = src/components/surfaces/web/SearchBinding.tsx
- MW = src/lib/surfaces/maxbld-web.ts
- SB9 = src/components/surfaces/web/StaticBinding.tsx
- ICO = src/components/surfaces/web/staticIcons.tsx
- PAR = src/tests/surfaces/search-parity.golden.test.ts
- WUI = src/tests/surfaces/search-web-binding.ui.test.tsx
- CON = src/tests/surfaces/surface-conformance.logic.test.ts
- SC = scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json
- SPV8 = ~/Buildo-scratch/mcfrontend/small-pages-v8/search.html

## 0. Facts that shape the web half (this tip)

A. Scope is ruled (RR-0587 D1 = A). The web half covers items 1 to 7 and the shared strings. Items 8 to 13 are owed by the card that switches the web lookup on.

B. The page is switched off.
- MAXBLD_WEB_LIVE is false (MW:19).
- page.tsx:23 mounts WEB_STATIC_SITUATION (MW:27-30), which has no recents.
- Every control is disabled (SearchPageClient.tsx:17).
- After sign-in a person lands on /account (host-policy.ts:139).
- The other states exist only as goldens and tests.

C. Card 9 did not give the search page a top bar.
- searchWebTree is header, box, reports-left, chips, notices, then footer (WSB:283-293). There is no bar.
- The shared bar is the private `barNode` (SB9:649-663), with classes in WEB_STATIC_LAYOUT (SB9:173-181, exported).
- Card 9's own handover, task-474 card :841, says: "task-480 (the web search page) should draw the same header builder ... Card 9 leaves SearchBinding unchanged".
- Card 9 also held the header's Lookup and Tracked Lots links for task-480 (task-474 card :1083, :1085).
- So "keep the Small Pages top bar" (RR-0587 D2) means building it here.

D. PAR allows exactly two ruled differences: the web footer and the phone legal line (PAR:50-77). A web bar reds it on refs and on block order unless PAR names a third difference. v1's "PAR green unedited" no longer holds.

E. The web goldens do have a writer. This corrects GROUNDER Point 3 ("No script writes them").
- buildGoldens in src/tests/surfaces/surface-goldens.ts:95 calls searchWebTree. Its header (:8-9) says a one-line `npx tsx` caller rewrites the goldens.
- T7 (src/tests/surfaces/admin-media.golden.test.ts:34-44) pins all 93 web goldens byte for byte.
- The fingerprint covers the descriptor and the content file (screen-checks.mjs:232-236). So every commit that edits SC or mobile_parcel_search.descriptor.json rebuilds all twelve .web.json files with that writer.
- Point 3 also stands, and is wider now: the title node is forced by PAR, and with items 1 to 7 every one of the twelve props changes, not two.

F. The glass is already in the closed icon list as `search` (ICO:17, the same path as SPV8:318). There is no `clock`. The web search binding renders no icon today. The C-8 exception table lists StaticIcon for STATIC only (CON:578).

G. Line drift in PLAN-v2: the T3 equality "footer.legal equals search.legal" is now at static-page.logic.test.ts:166 (PLAN-v2 cites :154).

## 1. Items on the web search page

**Item 1. Placeholder**
- Today: the ref `search.input.placeholder` (WSB:154) reads "Enter a Toronto address" (SC:14). No placeholder colour is set: the input class is `flex-1 ph-no-capture` (WSB:90).
- Change: the text arrives through the shared key (SC:14, PLAN-v2 commit 6). Add to L.input a placeholder colour aimed at the inner input, `[&_input]:placeholder:text-report-soft` (Q1's built default, same as the phone).
- Done by: the existing TextInput. No renderer change.
- Red first: WUI new case (h), the input class holds the placeholder token.
- Rests on: MD:2677 item 1; Q1 carried.

**Item 2. Glass on the right**
- Today: the bar holds the TextInput, then a Loader only while fetching (WSB:144-160). There is no glass.
- Change: one right-hand slot, a Group `go` sized h-11 w-11. It holds the Loader while fetching, otherwise `Icon search` (h-5 w-5, text-report-muted, aria-hidden by ICO:31). Bar padding becomes pl-5 pr-1.5, min-h-[52px] (MOCK:43).
- Done by:
  - the Icon entry `search`, which already exists (ICO:17);
  - a renderer case `Icon` returning `<StaticIcon/>` in WSB:391-439;
  - a CON:578 entry `SEARCH: { StaticIcon: '@/components/surfaces/web/staticIcons' }`. The import must use that exact module path.
- Red first: WUI (f), exactly one slot child: the icon at rest, the Loader when fetching, never both. CON's C-8 run reds until the exception exists.
- Rests on: RR-0587 D2, MD:2677 item 2.

**Item 3. Logo and spacing, under the Small Pages top bar**
- Today: header `pt-10 pb-6`, wordmark text-2xl bold, tagline mono 11 px (WSB:74-77). Column px-4 (WSB:73). No bar (fact C).
- Change, the centred lockup to the MOCK sizes:
  - 96 above, 36 below, gap 6 (MOCK:38);
  - with the drop-down open, 44 above and 24 below (MOCK:163); header() takes the situation and keys on showCount, as the phone does;
  - wordmark 800, 40/44, tracking -0.035em, accent report-amber-ink (MOCK:39; Inter 800 is loaded at layout.tsx:24);
  - tagline 600 9/12, tracking .18em, report-soft, not mono (MOCK:40);
  - column px-5 (MOCK:31).
- Change, the bar, built as the first child of the screen with testID `parcel-search-bar`:
  - the wordmark links to `/` (refs search.wordmark.max and .bld, which already exist);
  - one link, "Account", to `/account`, new key nav.account (default; see W1);
  - classes come from WEB_STATIC_LAYOUT (bar, container, barInner, navLinks, wordmark, wordmarkBld, navLink), never copied.
- Done by: existing Mantine Text drawn as the Next Link, as SB9:1150 does. This is one renderer line in the WSB Text case (WSB:398-399). The Group case gains `component`, as Stack has at WSB:393. Links are not disabled by the live switch (the WSB:418 rule).
- Red first:
  - WUI (g): the bar is first; its links' hrefs; its classes equal WEB_STATIC_LAYOUT's; its links stay enabled with runtime.disabled.
  - WUI (h): header class at rest and open.
  - PAR: new RED case, the bar removed or given an extra ref is reported.
- Rests on: RR-0587 D2, RR-0583 ("modularize the build"), MD:2681.

**Item 4. Reports-left line**
- Today: `mt-3` 13/18 (WSB:98).
- Change: `mt-7`, 11/15, report-soft (MOCK:48). Text unchanged, "until {reset}" kept (RR-0532 W5 A).
- Done by: class only.
- Red first: WUI (h).
- Rests on: MD:2677 item 4.

**Item 5. Recent searches**
- Today: pills in a Group with no title (WSB:188-200). WUI:131-147 counts at least 3 buttons; WUI:156 fires `set_input` by testID.
- Change:
  - a title Text from the new key search.recent.title, with the phone's testID, 600 11/15 uppercase, tracking .1em, report-soft, 40 above;
  - rows stay Buttons (lg, subtle) with the same testIDs, set_input and aria template;
  - each row holds `Icon clock` (18 px, report-field) and the address at 14/20 report-muted, min-h-[46px], gap 12, a hairline above every row but the first (MOCK:49-53);
  - the chip row becomes a Stack.
- Done by: the existing Button, Text and Stack. One Icon entry, `clock`, from MOCK:123 (circle r8.5 and 'M12 7.5V12l3 2', stroke 1.8), added to ICO:12-20 as a path. Named reason: RR-0575 put the clock in the closed icon list and RR-0587 D2 asks for clock rows on the web.
- Red first: WUI (f2) on the static golden: the title ref, one row per recent each with `data-icon="clock"`, testIDs unchanged, set_input still fires. PAR reds without the title (fact D).
- Rests on: RR-0575, RR-0584, RR-0587 D2.

**Item 6. Estimate line**
- Today: in the footer, last (WSB:169, :176). The footer is `mt-auto` (WSB:92) and its legal class is 13/18 report-soft (WSB:95), the same as the static footer's `legal` class (SB9:174).
- Change: the text only, through `search.legal` (SC:15). Position and size do not change: RR-0270 (PAR:50-54) puts it in the footer, and the web footer stays the same as every other web footer.
- Done by: nothing new.
- Red first: none new. WUI:72 reads the key live.
- Rests on: RR-0577, RR-0270; Q3 carried (W3).

**Item 7. Space between the entry and the suggestions**
- Today: drop has no padding (WSB:82); rows `px-4 py-2` (WSB:83); message `px-4 py-3` (WSB:85).
- Change: drop `pt-2.5 pb-1.5`; rows `min-h-[52px] px-5 py-1.5`; message `px-5 pt-3.5 pb-3` (MOCK:57, :58, :63).
- Done by: classes only.
- Red first: WUI (h).
- Rests on: MD:2677 item 7.

**Shared strings**
- search.input.placeholder (SC:14), search.legal (SC:15) and search.outside_toronto (SC:18) are drawn by the web at WSB:154, :169 and :262. They change in SC only.
- New keys:
  - search.recent.title (both targets);
  - nav.account (web only). Precedent: the four web-only footer.* keys at SC:2-5, listed at parcelScreens.golden.test.ts:122.
- Rests on: RR-0577, RR-0587 D1.

**Items 8 to 13**
- No web code. The outside line follows showOutside (WSB:260-263), so its string arrives with commit 5.
- Recorded as owed, as RR-0587 D1 asks: the MW:14-17 comment block gains "items 8 to 13 of task-480, and the addr route param never goes in a web URL (S-7)". WUI:163 already pins a lot row's href to exactly /parcel-tool/<id>, so v1's extra S-7 case is not needed.

**Item 14**
- No web caller sends fast or semi. Nothing to change.

## 2. Commits (PLAN-v2 order)

- Commits 1, 2, 3 and 7: no web file.
- Commit 4: the web goldens are rebuilt only if it edits SC or the search descriptor (T7). UNVERIFIED which files it edits.
- Commit 5 (strings):
  - SC changes, so all twelve .web.json files are rebuilt (fingerprint only) by the surface-goldens writer.
  - Red: T7 (admin-media.golden.test.ts:43) reds on the stale fingerprint before the rebuild. No test edit.
- Commit 6 (items 1 to 7 and Clock; phone and web together, forced by PAR:69-75):
  - WSB, ICO, CON (:578 exception; :282 string pin re-measured), WUI (f, f2, h), SC, the twelve web goldens.
  - binding_web_search.descriptor.json and its census copy: prose (the icon, the recent rows).
  - MW comment.
  - Spec 135: FE-62 dated note (clock joins N1; the web search binding is a second reader).
  - Spec 126 §11b.3 dated note.
  - PAR stays green unedited in this commit.
- Commit 6a (new, web only; directly after 6): the top bar.
  - WSB, SC (+nav.account), the generated slice.
  - The phone goldens (fingerprint only; search-golden-capture.ts --write) and the twelve web goldens.
  - PAR: a third named difference, WEB_BAR_REFS = nav.account, search.wordmark.bld, search.wordmark.max, plus `isWebBar` removed before the comparison; the bar must be the first child; one RED case.
  - parcelScreens.golden.test.ts:122 list (+nav.account); CON:282 pin +1; WUI (g).
  - Spec 126 note naming the third difference (RR-0587 D2).
  - Reason for a separate commit: it is the only commit that edits PAR, and it reviews on its own.

## 3. Web paths for the Files line

Already on the line: WSB, the twelve .web.json files, SC, the generated slice, parcelScreens.golden.test.ts, the .mobile.json files.

Add:
- src/components/surfaces/web/staticIcons.tsx
- src/lib/surfaces/maxbld-web.ts
- src/tests/surfaces/search-web-binding.ui.test.tsx
- src/tests/surfaces/search-parity.golden.test.ts
- src/tests/surfaces/surface-conformance.logic.test.ts
- scripts/surfaces/platform_shared/F14/surfaces/binding_web_search.descriptor.json
- scripts/surfaces/_schema/census/web-product.json
- docs/specs/02-web-admin/126_maxbld_surface_standard.md
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md

Add only if its generator --check moves:
- docs/specs/02-web-admin/136_mcfrontend_handbook.md
- docs/reports/generated/127-surface-registry.md

Readers checked and left unchanged:
- src/tests/surfaces/surface-goldens.ts: run, not edited.
- admin-media.golden.test.ts: the count stays 93.
- site-footer.logic.test.ts:61 and site-footer.ui and site-footer-route.ui: the footer is unchanged.
- web-daylight.logic.test.ts:49, :73: every new class is a report-* token at globals.css :94-129.
- search-reports-left.logic.test.ts:147.
- nav-by-route.logic.test.ts:388.
- maxbld-web-pages.logic.test.ts:182.
- web-landing.ui.test.tsx:258.
- bindings.json: the mapping and exports do not change; Icon is admitted by the CON exception, as on STATIC.
- SB9: WEB_STATIC_LAYOUT is already exported (SB9:134).
- page.tsx, SearchPageClient.tsx, error.tsx, not-found.tsx.
- static-page.logic.test.ts: its web side is unchanged under Q3 A.

## 4. Dropped from v1, and why

- W0: ruled A (RR-0587 D1).
- W1 and W2: ruled yes (RR-0587 D2). Replaced by the narrower W1 below.
- The 474 collision section: card 9 is folded (1c2a4b20c) and closed (RR-0639).
- "WSB shifts by four lines": stale.
- "PAR OFF, green unedited": reversed by fact D, for commit 6a only.
- The commit 4 S-7 test: WUI:163 already pins it.
- The commit 2 MW comment: moved to commit 6.
- The rule-list section: not re-run at this tip.
- "Items 9 to 13 have no page": restated as owed, per the ruling.

## 5. Open questions

**W1. Links in the search page's top bar.**
- The question: SPV8:315 draws Lookup, Tracked Lots and Account. Tracked Lots has no web page and no host row (host-policy.ts:40-73), so the link would be refused. Lookup is this page, and it is not where sign-in lands while the switch is off (host-policy.ts:139).
- Recommend: the wordmark and Account, as the signed-in pages draw them (static-page.json:1769-1779). Lookup and Tracked Lots go with the card that switches the lookup on.
- Rule: RR-0587 D2 and D1.
- Default if he does not answer: wordmark and Account.

**W3. Q3 (one legal line or two).** Still carried in QUESTIONS-RULED.md.
- Recommend: A.
- Rule: RR-0577.
- Default: A. The web search footer then reads shorter than the other web footers.

**W4. Q1 (placeholder grey).** Still carried. One answer serves both targets.
- Recommend: report-soft.
- Rule: Spec 117 §3.5.
- Default: report-soft.

**W5. Search footer classes.**
- The question: the search footer uses its own layout (WSB:92-96, :176); the other pages use SB9's footer classes. Card 9 :841 advises the static FooterLayout.
- Recommend: the static footer classes, for one look (RR-0583).
- Default: unchanged, because no ruling names it. Cost if yes: classes only, site-footer.logic.test.ts:61, goldens already rebuilding.

## 6. UNVERIFIED

- No test, generator or render was run, and the web page was not pictured.
- Whether `[&_input]:placeholder:` beats Mantine's placeholder colour inside @layer mantine (Spec 126 §11b.4). The fallback is a classNames prop in the TextInput case (WSB:400-411).
- Whether the phone's title node and glass slot carry testIDs. The web must copy them, because PAR:74 compares block order.
- The new value of the CON:282 string pin (669 today). It must be measured.
- Whether any lock forbids one binding module importing another binding's class table, and how much client bundle the WEB_STATIC_LAYOUT import adds.
- Whether SV-SBIND reads an Icon node's `name` in a search golden. It passes on static goldens.
- Whether commit 4 edits SC or the search descriptor.
- Whether the 135 note regenerates 136 or 127.
- Whether the sticky bar and the screen's min-h-screen overflow by 64 px at 1440.

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/src/components/surfaces/web/SearchBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/search-parity.golden.test.ts
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/search-web-binding.ui.test.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/components/surfaces/web/staticIcons.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/surface-goldens.ts
