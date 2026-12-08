// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.4 (Mantine CSS in @layer mantine beside Tailwind 4; Spec 33 amendment
//            2026-11-09), 11b.3 dated note 2026-11-11 (MF-44: the nested (maxbld) layout of the MaxBLD web pages, no root-layout move);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-61 (one Daylight table), FE-62 N2 (Inter on the MaxBLD web pages).
//
// MF-44 · the MaxBLD web pages' provider layout (listed in bindings.json providers): the layered library sheet, the colour-scheme script and the
// one provider module. It reads nothing and gates nothing: each page gates itself first (require-parcel-tool-page.ts). The admin layout beside it
// keeps its own forced light scheme (MF-37 batch C-2); nothing here is group-level.
// Dated 2026-11-29 (task-474, MF-100 · McWeb card 9; FE-61; RR-0546, operator, verbatim: "All web is done in Daylight.  Every web or app page is in
// Dayligtht - no confusion"; prior text kept as text: "forced dark (the S-002 search page is dark, Spec 117 §6.1)"): the scheme is forced light, so
// Mantine's own text and controls default to ink on paper on every page under this layout (the sign-in pages, terms-accept, the plain pages, the
// landing and the search page); the wrapper paints the paper ground and the ink text (report-page, report-ink) and carries the Inter class
// (FE-62 N2, RR-0549: next/font/google at 400, 600, 700 and 800, as the approved artifact loads it), here only: src/app/layout.tsx is Buildo's.
// Dated 2026-11-29 (task-474 Group C; FE-62 N1): the favicon is the house mark, linked at /icon.svg (a public host-table row rewritten to the committed
// src/app/(maxbld)/parcel-tool/icon.svg; the internal path would meet the authenticated /parcel-tool prefix row on maxbld.ca).
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@mantine/core/styles.layer.css';
import { ColorSchemeScript } from '@mantine/core';
import { Inter } from 'next/font/google';
import { AdminMantineProvider } from '@/components/surfaces/web/AdminMantineProvider';
import { landingMetadata } from '@/lib/surfaces/maxbld-landing';

// task-523 C5 (RR-0889, RR-0918 "the web title"): every page under this layout that sets no title of its own reads "MaxBLD Lot Intelligence" (the
// landing's title, nav.home and hero.tagline), not the root layout's Buildo title; a page with its own title wins; the description is left to each page.
export const metadata: Metadata = { title: landingMetadata().title, icons: { icon: '/icon.svg' } };

const inter = Inter({ subsets: ['latin'], weight: ['400', '600', '700', '800'], display: 'swap' });

export default function MaxbldParcelToolLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ColorSchemeScript forceColorScheme="light" />
      <AdminMantineProvider scheme="light">
        <div className={`${inter.className} min-h-screen bg-report-page text-report-ink`}>{children}</div>
      </AdminMantineProvider>
    </>
  );
}
