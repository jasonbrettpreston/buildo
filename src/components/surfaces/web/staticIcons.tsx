// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-62 (parts N1 to N5; N1 the closed icon list), FE-34 (closed names;
//            an unknown name throws), docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 (refs only; the page names an icon, never draws one).
//
// task-474 (MF-100 · McWeb card 9; RR-0549, operator, verbatim: "1-5 the with examples are much better. They are all approved",
// ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2842) · N1: the closed icon list of the web static page. The shapes are the approved Lot
// Intelligence artifact's own (~/Buildo-scratch/mcfrontend/landing-v11/src.html: the house mark :417, the arrow :421, the tick :521, the bell :508,
// the search glass :503, the chevron :463), drawn in currentColor so the caller's report-* text class colours them. Every icon is decorative
// (aria-hidden): its meaning is the text beside it. A page row never carries an svg; the binding names an icon from this list and an unknown name
// throws (nothing is skipped silently). This module is the one place a static-page svg is drawn (the binding itself renders listed parts only, C-8).
// task-480 commit 6 (dated 2026-12-01; RR-0575 "clock icon yes", MORNING-DECISIONS.md:2969; RR-0587 D2 "glass right and clock rows as on the phone"): the
// web SEARCH binding is a second reader (the glass at the right of the bar and the clock of each recent search row); + clock, the accepted search mock's own
// shape (~/Buildo-scratch/mcfrontend/search-loading-v2/index.html:123, circle r 8.5 drawn as a path, and the hands), used by the search page only.
// task-476 commit 2b (dated 2026-12-01; RR-0661 O1 "All recommendations are approved for these", MORNING-DECISIONS.md:3376; plan fold 14): + warning, the
// Small Pages v8 banner triangle (~/Buildo-scratch/mcfrontend/small-pages-v8/login.html:318), drawn by the MaxBLD Log in banner (LoginForm.tsx) only.
import type { ReactElement } from 'react';

const PATHS = {
  house: { box: '0 0 28 28', width: 2, d: ['M7 20V12l7-5 7 5v8'], rect: true },
  arrow: { box: '0 0 20 20', width: 2, d: ['M4 10h12M11 5l5 5-5 5'], rect: false },
  tick: { box: '0 0 24 24', width: 3, d: ['M5 12l5 5L20 7'], rect: false },
  bell: { box: '0 0 20 20', width: 1.6, d: ['M5 8a5 5 0 0 1 10 0c0 5 2 6 2 6H3s2-1 2-6M8.5 17a1.7 1.7 0 0 0 3 0'], rect: false },
  search: { box: '0 0 24 24', width: 1.75, d: ['M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-3.5-3.5'], rect: false },
  chevron: { box: '0 0 16 16', width: 1.75, d: ['M3 6l5 5 5-5'], rect: false },
  skip: { box: '0 0 16 16', width: 1.75, d: ['M3 3l6 5-6 5zM12 3v10'], rect: false }, // task-474 walk fix step 2b: the frame bar's Skip (src.html:433)
  clock: { box: '0 0 24 24', width: 1.8, d: ['M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17z', 'M12 7.5V12l3 2'], rect: false }, // task-480: the recent search rows (search page only)
  warning: { box: '0 0 24 24', width: 1.75, d: ['M12 3L2 21h20zM12 10v5M12 18v.01'], rect: false }, // task-476: the Log in banner (login.html:318)
} as const;

export type StaticIconName = keyof typeof PATHS;
/** The closed list (FE-62 N1). */
export const STATIC_ICON_NAMES = Object.keys(PATHS) as StaticIconName[];

/** One decorative icon by its closed name; an unknown name throws. */
export function StaticIcon({ name, className }: { name: string; className?: string | undefined }): ReactElement {
  if (!Object.hasOwn(PATHS, name)) throw new Error(`staticIcons: unknown icon "${name}" (the closed list is ${STATIC_ICON_NAMES.join(', ')})`);
  const p = PATHS[name as StaticIconName];
  return (
    <svg viewBox={p.box} fill="none" stroke="currentColor" strokeWidth={p.width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" data-icon={name} className={className}>
      {p.rect ? <rect x="1" y="1" width="26" height="26" rx="6" /> : null}
      {p.d.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
