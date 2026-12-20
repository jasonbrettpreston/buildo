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
// task-138 (MF-141, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the
// eight animated models): a cover cell draws its option label only when the option has one (the six renovation options have none).
// Session 10 step A (RR-0608): the cover (the report top the fold builds and the end settles, index.html:557) in the sample view's words; the
// engine draws its pictures, the fold, Skip / Replay and the hand-off to the scrollable sample. Left: the calm (reduced motion) view.
import { useEffect, useRef } from 'react';
import type { PageView, ReportView as LoadingView } from '@/lib/surfaces/report/core';
import type { StaticValues } from '@/components/surfaces/web/StaticBinding';
import { fillThumbs, LOT_STEPS, sceneCoverOf, sceneOptionsOf, startSample, type SampleController, type Step } from '@/components/surfaces/web/sampleScene';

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
// the report mark (brand lockup, index.html:557 .bpr-mark): the white tile with the lot and the house, drawn as the artifact draws it
const Mark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x=".25" y=".25" width="31.5" height="31.5" rx="7" fill="#ffffff" stroke="#e9e3d8" strokeWidth=".5" /><path d="M3 21.5L16 29V30.7L3 23.2Z" fill="#e6dfd2" /><path d="M16 29L29 21.5V23.2L16 30.7Z" fill="#d8d0c2" /><path d="M3 21.5L16 14L29 21.5L16 29Z" fill="#f8f6f1" /><path d="M6.2 21.5L16 15.84L25.8 21.5L16 27.16Z" fill="#f59e0b" fillOpacity=".22" stroke="#d98a00" strokeWidth=".8" strokeLinejoin="round" /><path d="M16 25.6L22.93 21.6L27.2 22.4L20.4 26.4Z" fill="#46321e" fillOpacity=".16" /><path d="M9.94 22.1L16 25.6V18.6L12.97 12.35L9.94 15.1Z" fill="#ffffff" /><path d="M16 25.6L22.93 21.6V14.6L16 18.6Z" fill="#ddd4c6" /><path d="M12.97 12.35L19.9 8.35L22.93 14.6L16 18.6Z" fill="#efe8dc" /><path d="M9.94 22.1L16 25.6L22.93 21.6V14.6L19.9 8.35L12.97 12.35L9.94 15.1Z M16 25.6V18.6L12.97 12.35 M16 18.6L22.93 14.6" fill="none" stroke="#8a8172" strokeOpacity=".55" strokeWidth=".55" strokeLinejoin="round" /></svg>
);

/** The sample box: the stage (the scene svg; the mark, the option label and the by-law card over it), the checklist box below it with the ready line. */
export function LandingSampleAnimation({ demo, values, sample }: { demo: LoadingView; values: StaticValues; sample?: PageView | undefined }) {
  const facts = factsOf(demo, values);
  const { options, words } = sceneOptionsOf(sample);
  const cv = sceneCoverOf(sample);
  const ready = demo.checked?.ready.text ?? '';
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (root === null) return undefined;
    const steps: Step[] = [...facts.map((f) => ({ active: f.verb, done: [{ t: f.num, num: true }, { t: f.rest }] })), ...LOT_STEPS];
    const c = startSample(root, { steps, options, words, ready });
    fillThumbs(document, cv.cells.map((x) => x.id)); // session 10 step B: the step 2 rows, the alert card row and the sample's option cards
    (window as Hooked).__lsaDemo = c;
    return () => { c.destroy(); if ((window as Hooked).__lsaDemo === c) delete (window as Hooked).__lsaDemo; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- the props are the server's, fixed for the page's life; the engine starts once
  return (
    <div className="lsa" data-testid="landing-demo" ref={ref}>
      {/* session 11 step 1: the gradients and blurs, in an svg that stays drawn (the stage svg is display:none in the report view; index.html:505) */}
      <svg className="lsa-defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="lsa-sph" cx=".36" cy=".32" r=".75"><stop offset="0" stopColor="#f6f7f0" /><stop offset=".55" stopColor="#dfe2d3" /><stop offset="1" stopColor="#c4c8b3" /></radialGradient>
          <filter id="lsa-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".45" /></filter>
          <filter id="lsa-softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
          <radialGradient id="lsa-sage" cx=".36" cy=".32" r=".75"><stop offset="0" stopColor="#f4f6ec" /><stop offset=".55" stopColor="#d9ddc8" /><stop offset="1" stopColor="#b9c0a4" /></radialGradient>
        </defs>
      </svg>
      <div className="stage" data-part="stage">
        <svg data-part="sv" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of the process: the city, the street, a typical lot, the by-law search, then each option built as a card model and folded into the report. It is not this lot.">
          <g data-part="flipg"><g data-part="cam"><g data-part="city" /><g data-part="dyn" /></g></g>
        </svg>
        <div className="ovl"><div className="wmk" data-part="wmk" aria-hidden="true">Max<b>BLD</b></div>
          <div className="lab" data-part="lab" aria-hidden="true"><div className="lab-in" data-part="labIn"><span className="lab-o" data-part="labO" /><span className="lab-t" data-part="labT" /><span className="lab-m">{words.max} <b data-part="labN">0</b> {words.unit}</span></div></div>
          <div className="bl" data-part="bl" aria-hidden="true"><div className="bl-h"><span>Zoning By-law 569-2013</span><span>Toronto</span></div><div className="bl-bar"><i data-part="blBar" /></div><div className="bl-win"><div className="bl-roll" data-part="blRoll" /></div></div>
          {/* session 10 step A (RR-0608): the report top the fold builds and the end settles (index.html:557); the engine draws each cell's picture */}
          <div className="cover" data-part="cover"><i className="cv-bg" data-part="cvbg" /><header className="rc-cover" aria-labelledby="lsa-rc-title"><p className="rc-wm" aria-hidden="true">Max<b>BLD</b></p>
            <h2 className="bpr-cover" id="lsa-rc-title"><span className="bpr-mark" aria-hidden="true"><Mark /></span><span className="bpr-n">{cv.titleHead}<span className="bpr-r">{cv.titleLast}<span className="bpr-tm">™</span></span></span></h2>
            <p className="rc-addr"><span className="rc-v">{cv.address}</span></p>
            <nav className="rc-glance" aria-label={cv.heading}><ol className="rc-gl">{cv.cells.map((c) => <li key={c.id}><a className="rc-gi" href={`#${c.id}`} tabIndex={-1}><span className="rc-th" data-thumb={c.n} /><span className="rc-gt">{c.label ? <span className="rc-go">{c.label}</span> : null}<span className="rc-gn">{c.name}</span><span className="rc-gs">{`${c.max} `}<b><span className="rc-v">{c.value}</span>{` ${c.unit}`}</b></span></span></a></li>)}</ol></nav></header></div>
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
