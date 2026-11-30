'use client';
// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (dated note 2026-11-30: this one file is illustrative and exempt from
//            the no-maths scan, src/tests/surfaces/report-no-maths.logic.test.ts EXEMPT), docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3
//            (web_landing).
//
// task-474 step D (RR-0601, RR-0602, RR-0603; McWeb card 9): the landing's sample box as the approved Lot Intelligence artifact draws and plays it
// (~/Buildo-scratch/mcfrontend/landing-v11/index.html :533-560 markup, :681-1424 scene engine, wire.js playback). Ported, not redesigned. It is a
// sample: its count-up only shows a number being reached; the real report page is unchanged (no maths there). Texts come from the server's demo view
// (the citywide lines, their verbs, the ready line) and the committed sample; the scene's own illustration texts stay as the artifact has them.
// Its styles are landing-sample.css, imported by src/app/globals.css. Rendered by StaticBinding.tsx for the hero's demo part (a named exception of FE-31 C-8, surface-conformance SHARED_REPORT_RENDERERS).
import type { ReportView as LoadingView } from '@/lib/surfaces/report/core';
import type { StaticValues } from '@/components/surfaces/web/StaticBinding';

/** One checklist line: the key, the working verb, and the done fact split at its number (the number is the count-up target, drawn bold). */
type Fact = { key: string; verb: string; num: string; rest: string };

const factsOf = (demo: LoadingView, values: StaticValues): Fact[] =>
  (demo.checked?.groups ?? []).flatMap((g) => g.lines.map((x) => {
    const num = values[`checked.${g.key}.${x.key}`];
    if (num === undefined || !x.text.startsWith(num)) throw new Error(`landing sample: the fact ${g.key}.${x.key} does not start with its value`);
    return { key: x.key, verb: x.verb, num, rest: x.text.slice(num.length) };
  }));

const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

/** The sample box: the stage (the scene svg, the MaxBLD mark over it), the checklist box below it, and the ready line's slot. */
export function LandingSampleAnimation({ demo, values }: { demo: LoadingView; values: StaticValues }) {
  const facts = factsOf(demo, values);
  return (
    <div className="lsa" data-testid="landing-demo">
      <div className="stage">
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of the process: the city, the street, a typical lot, the by-law search, then each option built as a card model and folded into the report. It is not this lot.">
          <defs>
            <radialGradient id="lsa-sph" cx=".36" cy=".32" r=".75"><stop offset="0" stopColor="#f6f7f0" /><stop offset=".55" stopColor="#dfe2d3" /><stop offset="1" stopColor="#c4c8b3" /></radialGradient>
            <filter id="lsa-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".45" /></filter>
            <filter id="lsa-softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
          </defs>
          <g data-part="flipg"><g data-part="cam"><g data-part="city" /><g data-part="dyn" /></g></g>
        </svg>
        <div className="ovl"><div className="wmk" aria-hidden="true">Max<b>BLD</b></div></div>
      </div>
      <div className="fwin"><div className="fclip"><ol className="facts" aria-label="Checks for this lot" aria-busy="true">
        {facts.map((f) => <li key={f.key} data-key={f.key} data-verb={f.verb}><span className="ic" aria-hidden="true"><Tick /></span><span className="tx"><b className="num">{f.num}</b>{f.rest}</span></li>)}
      </ol></div></div>
      <div className="end"><p className="ready">{demo.checked?.ready.text}</p></div>
    </div>
  );
}
