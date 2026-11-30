'use client';
// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the scene engine it starts, sampleScene.ts, is the one exempt
//            file; this wrapper carries no maths), docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (web_landing).
//
// task-474 step D (RR-0601, RR-0602, RR-0603, RR-0604; McWeb card 9): the landing's sample box as the approved Lot Intelligence artifact draws and
// plays it (~/Buildo-scratch/mcfrontend/landing-v11/index.html :533-560 markup). Session 9 step 1 (RR-0608, RR-0609): the thin wrapper. The scene
// engine is the one web engine in sampleScene.ts; this file holds the markup (data-part names the engine drives), the checklist facts read from the
// server's demo view, and the useEffect that starts the engine on this component's root. Texts come from the server's demo view (the citywide
// lines, their verbs, the ready line) and the committed sample's option rows. Its styles are landing-sample.css, imported by src/app/globals.css.
// Rendered by StaticBinding.tsx for the hero's demo part (a named exception of FE-31 C-8, surface-conformance SHARED_REPORT_RENDERERS).
// Step D (b) leaves out, for the next sub-steps (RR-0604 order): the fold into the report top (the cover and its option pictures; until it lands the
// last built model stays on the turntable at the end), Skip and the hand-off to the scrollable sample, and the calm (reduced motion) view.
import { useEffect, useRef } from 'react';
import type { PageView, ReportView as LoadingView } from '@/lib/surfaces/report/core';
import type { StaticValues } from '@/components/surfaces/web/StaticBinding';
import { LOT_STEPS, sceneOptionsOf, startSample, type SampleController, type Step } from '@/components/surfaces/web/sampleScene';

/** One checklist line: the key, the working verb, and the done fact split at its number (the number is the count-up target, drawn bold). */
type Fact = { key: string; verb: string; num: string; rest: string };

const factsOf = (demo: LoadingView, values: StaticValues): Fact[] =>
  (demo.checked?.groups ?? []).flatMap((g) => g.lines.map((x) => {
    const num = values[`checked.${g.key}.${x.key}`];
    if (num === undefined || !x.text.startsWith(num)) throw new Error(`landing sample: the fact ${g.key}.${x.key} does not start with its value`);
    return { key: x.key, verb: x.verb, num, rest: x.text.slice(num.length) };
  }));

const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
type Hooked = Window & { __lsaDemo?: SampleController };

/** The sample box: the stage (the scene svg; the mark, the option label and the by-law card over it), the checklist box below it with the ready line. */
export function LandingSampleAnimation({ demo, values, sample }: { demo: LoadingView; values: StaticValues; sample?: PageView | undefined }) {
  const facts = factsOf(demo, values);
  const { options, words } = sceneOptionsOf(sample);
  const ready = demo.checked?.ready.text ?? '';
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (root === null) return undefined;
    const steps: Step[] = [...facts.map((f) => ({ active: f.verb, done: [{ t: f.num, num: true }, { t: f.rest }] })), ...LOT_STEPS];
    const c = startSample(root, { steps, options, words, ready });
    (window as Hooked).__lsaDemo = c;
    return () => { c.destroy(); if ((window as Hooked).__lsaDemo === c) delete (window as Hooked).__lsaDemo; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- the props are the server's, fixed for the page's life; the engine starts once
  return (
    <div className="lsa" data-testid="landing-demo" ref={ref}>
      <div className="stage" data-part="stage">
        <svg data-part="sv" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of the process: the city, the street, a typical lot, the by-law search, then each option built as a card model and folded into the report. It is not this lot.">
          <defs>
            <radialGradient id="lsa-sph" cx=".36" cy=".32" r=".75"><stop offset="0" stopColor="#f6f7f0" /><stop offset=".55" stopColor="#dfe2d3" /><stop offset="1" stopColor="#c4c8b3" /></radialGradient>
            <filter id="lsa-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".45" /></filter>
            <filter id="lsa-softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
          </defs>
          <g data-part="flipg"><g data-part="cam"><g data-part="city" /><g data-part="dyn" /></g></g>
        </svg>
        <div className="ovl"><div className="wmk" data-part="wmk" aria-hidden="true">Max<b>BLD</b></div>
          <div className="lab" data-part="lab" aria-hidden="true"><div className="lab-in" data-part="labIn"><span className="lab-o" data-part="labO" /><span className="lab-t" data-part="labT" /><span className="lab-m">{words.max} <b data-part="labN">0</b> {words.unit}</span></div></div>
          <div className="bl" data-part="bl" aria-hidden="true"><div className="bl-h"><span>Zoning By-law 569-2013</span><span>Toronto</span></div><div className="bl-bar"><i data-part="blBar" /></div><div className="bl-win"><div className="bl-roll" data-part="blRoll" /></div></div>
        </div>
      </div>
      <div className="fwin" data-part="fwin"><p className="ready" data-part="ready">{ready}</p><div className="fclip" data-part="fclip"><ol className="facts" data-part="facts" aria-label="Checks for this lot" aria-busy="true">
        {facts.map((f) => <li key={f.key} data-key={f.key} data-verb={f.verb}><span className="ic" aria-hidden="true"><Tick /></span><span className="tx"><b className="num">{f.num}</b>{f.rest}</span></li>)}
        {LOT_STEPS.map((s, i) => <li key={`lot-${i}`}><span className="ic" aria-hidden="true"><Tick /></span><span className="tx" /></li>)}
      </ol></div></div>
      <div className="end" />
    </div>
  );
}
