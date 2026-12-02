// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 (render states: the loading tree the animation plays over)
// 🔗 SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-35 (the REPORT loading state "What we checked")
//
// task-481 A3 (MF-109; RR-0579, MD:2992: "We are keeping these calculations because these apply to all builds"): the by-law card inside the loading
// animation, as data. The card flicks through ROLL, then settles on SETTLED, as the approved Processing demo draws it
// (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html:318-322). Each pair is a real Zoning By-law 569-2013 regulation id and its
// article title, pinned to docs/reference/bylaw-provisions.json by src/tests/build-card.logic.test.ts. These are rules, not lot results: a pair holds
// only an id and a title, never a lot value. No consumer reads this module before Phase B (the server's loading tree carries it then).

/** One line of the by-law card: a regulation id (the article) and its article title. */
export type BuildCardPair = { readonly id: string; readonly title: string };

const pair = (id: string, title: string): BuildCardPair => ({ id, title });

/** The fourteen lines the card flicks past, in the demo's order (DEMO:320-321). */
export const BUILD_CARD_ROLL: readonly BuildCardPair[] = [
  pair('10.20.30.10', 'Lot Area'),
  pair('150.8.60.20', 'Setbacks'),
  pair('10.20.40.20', 'Building Length'),
  pair('150.7.60.40', 'Height'),
  pair('10.20.30.20', 'Lot Frontage'),
  pair('150.7.60.50', 'Floor Area'),
  pair('150.8.60.50', 'Floor Area'),
  pair('150.8.60.40', 'Height'),
  pair('150.7.60.70', 'Lot Coverage'),
  pair('10.20.40.40', 'Floor Area'),
  pair('150.8.60.70', 'Lot Coverage'),
  pair('150.7.60.20', 'Setbacks'),
  pair('10.20.30.40', 'Lot Coverage'),
  pair('10.20.40.20', 'Building Length'),
];

/** The four lines the card settles on, in the demo's order (DEMO:322). */
export const BUILD_CARD_SETTLED: readonly BuildCardPair[] = [
  pair('10.20.40.10', 'Height'),
  pair('10.20.40.70', 'Setbacks'),
  pair('10.20.30.40', 'Lot Coverage'),
  pair('10.20.40.30', 'Building Depth'),
];
