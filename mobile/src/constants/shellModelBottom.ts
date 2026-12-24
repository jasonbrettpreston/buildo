// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-76 (the shell sizing as data, task-565) and FE-47 (tunables are data),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md (Cross-Spec Dependencies: the phone report frame), docs/specs/02-web-admin/mcadopt-standard.md
//            (the mock as the standard); plan PLAN-565-v3 section 3, RR-1365 D4.
//
// task-565 (MF-153, ADOPT.SHELL): the picture card's model bottom by window and text size, as data, until the live model is drawn in the card (task-575 #25
// deletes this table). The mock measures its drawn model on every frame (measureOnce M:6599-6630); the app has no model in the card yet, so the mock's own
// card heights are captured once and kept here. Each row: the window (w, h) and the text size (100, 130, 160, 200) of the capture; nb, rent and ren are the
// card height of each category less the margin MB 12 (the model bottom), q the question card height (CHQ). reportSizing.ts reads the nearest row not above
// the window (w, h and text each at most the phone's), else it draws the card at min(SHF, room) with no model term (RR-1365 D4).
// Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076.
// Capture grid: window heights 667, 740, 844, 932 x widths 360, 390, 768 x text 100, 130, 160, 200, from __v12.geo().CH and CHQ at
// ?report&hint=0&ld=0&at=option-1 (the scratch capture ~/Buildo-scratch/lanes-20261223/mcshell565/capture/capture-sizing.mjs; FE-48: never copied here).

/** One captured row (px). */
export type ModelBottomRow = { readonly w: number; readonly h: number; readonly text: number; readonly nb: number; readonly rent: number; readonly ren: number; readonly q: number };

export const SHELL_MODEL_BOTTOM_MOCK_SHA = '156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076';

export const SHELL_MODEL_BOTTOM: readonly ModelBottomRow[] = Object.freeze([
  { w: 360, h: 667, text: 100, nb: 210, rent: 210, ren: 158, q: 253 },
  { w: 360, h: 667, text: 130, nb: 210, rent: 210, ren: 158, q: 262 },
  { w: 360, h: 667, text: 160, nb: 210, rent: 210, ren: 158, q: 262 },
  { w: 360, h: 667, text: 200, nb: 210, rent: 210, ren: 158, q: 262 },
  { w: 390, h: 667, text: 100, nb: 200, rent: 200, ren: 148, q: 267 },
  { w: 390, h: 667, text: 130, nb: 200, rent: 200, ren: 148, q: 276 },
  { w: 390, h: 667, text: 160, nb: 200, rent: 200, ren: 148, q: 276 },
  { w: 390, h: 667, text: 200, nb: 200, rent: 200, ren: 148, q: 276 },
  { w: 768, h: 667, text: 100, nb: 200, rent: 200, ren: 148, q: 295 },
  { w: 768, h: 667, text: 130, nb: 200, rent: 200, ren: 148, q: 304 },
  { w: 768, h: 667, text: 160, nb: 200, rent: 200, ren: 148, q: 304 },
  { w: 768, h: 667, text: 200, nb: 200, rent: 200, ren: 148, q: 304 },
  { w: 360, h: 740, text: 100, nb: 283, rent: 283, ren: 231, q: 257 },
  { w: 360, h: 740, text: 130, nb: 283, rent: 283, ren: 231, q: 262 },
  { w: 360, h: 740, text: 160, nb: 283, rent: 283, ren: 231, q: 262 },
  { w: 360, h: 740, text: 200, nb: 283, rent: 283, ren: 231, q: 262 },
  { w: 390, h: 740, text: 100, nb: 273, rent: 273, ren: 221, q: 271 },
  { w: 390, h: 740, text: 130, nb: 273, rent: 273, ren: 221, q: 276 },
  { w: 390, h: 740, text: 160, nb: 273, rent: 273, ren: 221, q: 276 },
  { w: 390, h: 740, text: 200, nb: 273, rent: 273, ren: 221, q: 276 },
  { w: 768, h: 740, text: 100, nb: 273, rent: 273, ren: 221, q: 299 },
  { w: 768, h: 740, text: 130, nb: 273, rent: 273, ren: 221, q: 304 },
  { w: 768, h: 740, text: 160, nb: 273, rent: 273, ren: 221, q: 304 },
  { w: 768, h: 740, text: 200, nb: 273, rent: 273, ren: 221, q: 304 },
  { w: 360, h: 844, text: 100, nb: 349, rent: 302, ren: 335, q: 259 },
  { w: 360, h: 844, text: 130, nb: 358, rent: 311, ren: 335, q: 262 },
  { w: 360, h: 844, text: 160, nb: 358, rent: 311, ren: 335, q: 262 },
  { w: 360, h: 844, text: 200, nb: 362, rent: 315, ren: 335, q: 262 },
  { w: 390, h: 844, text: 100, nb: 377, rent: 304, ren: 325, q: 276 },
  { w: 390, h: 844, text: 130, nb: 377, rent: 307, ren: 325, q: 276 },
  { w: 390, h: 844, text: 160, nb: 377, rent: 310, ren: 325, q: 276 },
  { w: 390, h: 844, text: 200, nb: 377, rent: 314, ren: 325, q: 276 },
  { w: 768, h: 844, text: 100, nb: 377, rent: 341, ren: 325, q: 304 },
  { w: 768, h: 844, text: 130, nb: 377, rent: 344, ren: 325, q: 304 },
  { w: 768, h: 844, text: 160, nb: 377, rent: 347, ren: 325, q: 304 },
  { w: 768, h: 844, text: 200, nb: 377, rent: 351, ren: 325, q: 304 },
  { w: 360, h: 932, text: 100, nb: 349, rent: 302, ren: 376, q: 259 },
  { w: 360, h: 932, text: 130, nb: 358, rent: 311, ren: 376, q: 262 },
  { w: 360, h: 932, text: 160, nb: 358, rent: 311, ren: 376, q: 262 },
  { w: 360, h: 932, text: 200, nb: 362, rent: 315, ren: 376, q: 262 },
  { w: 390, h: 932, text: 100, nb: 379, rent: 304, ren: 412, q: 276 },
  { w: 390, h: 932, text: 130, nb: 381, rent: 307, ren: 412, q: 276 },
  { w: 390, h: 932, text: 160, nb: 381, rent: 310, ren: 412, q: 276 },
  { w: 390, h: 932, text: 200, nb: 385, rent: 314, ren: 412, q: 276 },
  { w: 768, h: 932, text: 100, nb: 412, rent: 341, ren: 412, q: 304 },
  { w: 768, h: 932, text: 130, nb: 412, rent: 344, ren: 412, q: 304 },
  { w: 768, h: 932, text: 160, nb: 412, rent: 347, ren: 412, q: 304 },
  { w: 768, h: 932, text: 200, nb: 412, rent: 351, ren: 412, q: 304 },
]);
