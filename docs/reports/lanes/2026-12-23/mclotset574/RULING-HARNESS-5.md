# Grounder ruling 5 (sonnet, read-only Explore), 2026-12-23, lane mclotset574: the harness override when the captured pages carry no scenes
RULING: a, amended. The props fixtures carry no view.page.scenes and no checked.lot (checking.mobile.json:9 has a checked view without lot; page fixtures have no checked), so A18 read literally throws on every page pair, against A15 (all twelve triples pair).
Build in mobile/app/(auth)/report-compare.tsx, inside if (__DEV__) only:
1. override is taken out of f before the spread (T26); read only in the __DEV__ branch.
2. f.checked present: checked = {...f.checked, lot: {corner, lane}} (the loader, state slow).
3. f.view.page present: scenes present -> each scene's corner, lane and storeys overwritten; scenes absent -> not created (the server flow's field, C2; card 575 reads it).
4. The applied corner, lane and storeys shown on screen in dev, "storeys read by card 575"; with no scenes, "scenes: none in this page (read by card 575)".
5. Throw in dev only when an override is requested and nothing carries it (no f.checked and no f.view.page).
Reasons: A15 evidence limits (card :330), A18 choice d (text rows keep the base page), RR-1358 choice c (no page fixtures); (b) regrows the MF-48 props goldens; (c) invents server-owned scenes.
