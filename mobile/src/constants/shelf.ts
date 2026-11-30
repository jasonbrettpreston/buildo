// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §6.1 (Daylight tokens), task-479 (PLAN-479-phone-now commit 1; RR-0582,
//            MORNING-DECISIONS.md:3006). Drawn from Small Pages v8 opening.html:100-103 (.tabbar).
//
// The MaxBLD bottom shelf colours in Daylight. A file of its own (named reason): the only file that held the shelf values,
// src/constants/parcelSearch.ts, belongs to another card (task-480), so the shelf reads these instead; the height and the bottom pad
// are still read from parcelSearch.ts. Import-free on purpose: constants files are evaluated by the theme emitter without a bundler.
export const SHELF_HEX = {
  /** The screen ground behind the parcel-tool Stack: the report page paper (--page). */
  screen: '#f4f1eb',
  /** The shelf: white at 94 percent (.tabbar background). */
  shelf: 'rgba(255,255,255,0.94)',
  /** The 1 px top line (--s-outer-b). */
  border: '#e9e3d8',
  /** Inactive tab icon and label (--t3). */
  inactive: '#655f55',
  /** Active tab icon and label (--ink). */
  active: '#1d1b18',
  /** The 2 px marker over the active tab (--amber). */
  marker: '#f59e0b',
} as const;
