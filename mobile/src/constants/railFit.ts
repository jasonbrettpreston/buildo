// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md (text size and layout at 375 and tablet), the approved phone mock v34
//            (~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html; fitRows and railFade M:6847, the rail CSS M:1458-1462, M:1514-1518).
//
// task-578 (MF-165 P4; E7, orchestrator decision RR-1381 item 3; grounder Sonnet-RailFit-G578): the rail text-fit table, captured from the mock in a browser
// (mobile/__tests__/fixtures/rail-fit.mock.json; the capture stays in scratch, FE-48). No existing table holds the mock's measured rail fit at each width and
// text size. Per width (360, 390, 768) and text size (100 to 200): ren, the Renovate two-row rail's tightening step (0 none, 1 t1, 2 t2; its rows are
// task-585's); nb and rent, the New Build and Rental rails' scroll room in px at option 1 and option 3 (0: the chips fit, no edge fade).
export const RAIL_FIT_MOCK_SHA = '156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076';
export type RailFitRow = { w: number; text: number; ren: 0 | 1 | 2; nb: number; rent: number };
export const RAIL_FIT: readonly RailFitRow[] = [
  { w: 360, text: 100, ren: 0, nb: 33, rent: 0 },
  { w: 360, text: 130, ren: 2, nb: 99, rent: 0 },
  { w: 360, text: 160, ren: 2, nb: 165, rent: 0 },
  { w: 360, text: 200, ren: 2, nb: 263, rent: 0 },
  { w: 390, text: 100, ren: 0, nb: 3, rent: 0 },
  { w: 390, text: 130, ren: 1, nb: 69, rent: 0 },
  { w: 390, text: 160, ren: 2, nb: 135, rent: 0 },
  { w: 390, text: 200, ren: 2, nb: 233, rent: 0 },
  { w: 768, text: 100, ren: 0, nb: 0, rent: 0 },
  { w: 768, text: 130, ren: 0, nb: 0, rent: 0 },
  { w: 768, text: 160, ren: 0, nb: 0, rent: 0 },
  { w: 768, text: 200, ren: 0, nb: 0, rent: 0 },
];
/** The row for a window width and text size: the widest captured width not above the window (the narrowest under 360) and, in it, the largest captured
 *  text size not above the phone's (the smallest under 100); so a narrower window or a larger text never reads a looser row. */
export const railFitOf = (w: number, fontScale: number): RailFitRow => {
  const widths = [...new Set(RAIL_FIT.map((r) => r.w))];
  // RAIL_FIT is a non-empty constant table (8 rows), so widths[0] exists (Station-Grounder-578-1)
  const cw = widths.filter((x) => x <= w).pop() ?? widths[0]!;
  const inW = RAIL_FIT.filter((r) => r.w === cw);
  // inW holds the rows of a width taken from the table, so it is never empty
  return inW.filter((r) => r.text <= fontScale * 100).pop() ?? inW[0]!;
};
