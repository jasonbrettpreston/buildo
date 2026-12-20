// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-11-09, MF-14: one component, the layout table), 11a.10 (ad slots), 5.3 (client is glass),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 15 (same everywhere), Rule 16 (no maths), Rule 17 (honest display), R-34 (an ad is never inside a card),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-24; approved mock v21 (open-questions.md "mock v21: APPROVED", rulings 1 a and 2).
//
// MF-57 · McFrontend queue. THE v21 report page over the page view (pageViewOf). MF-19 (2026-11-11): the after-entry line section (D-5); the accessibility fold A12 on the sheet (scroll cap, alert, native radio pair). It reads parts by ROLE (scripts/surfaces/_schema/report-page.json
// `kinds`), never a field name, a target name or a number: the layout row decides whether the details panels start closed with toggles
// (`details: collapsed`) or open without them (`expanded`). Every text is a part's text as built on the server; a pending part shows the ruled
// pending text in its own slot in one muted style (data-pending). Colours are the named report-* theme colours (ruling 1 a); geometry is in
// class strings (the FE-05 lock bans number literals here). The one client island is ReportPageToggles (UI state only).
// MF-106 (task-484 commit 5, plan fold 10; RR-0641, RR-0652, RR-0661 A1; task-489, fe.63): the favourite heart from an OPTIONAL host prop (the FE-60 act shape: a form posting
// `favourite` to the server action the mount passes; the option id, or empty on the favourite, which the action maps to null through favouriteBodyFromForm
// (src/app/api/parcels/tracked/types.ts) before PATCH /api/parcels/tracked, the clear). No prop: nothing drawn (admin preview and the landing stay as they are; the live
// web mount waits MB-44). It sits in a row above the picture (top right of the frame, not on the image); its name is the phone's page texts (heart.mark, heart.marked) with the option's label part. The page itself carries no user key.
import Link from 'next/link';
import { Fragment, type ReactElement } from 'react';
import type { ConceptView, PagePart, PageSection, PageView, SideLabels, SideView, ViewImage } from '../../lib/surfaces/report/core';
import { BlueprintImg, GallerySlide, PictureImg, ReportPageToggles } from './ReportPageToggles';
import { footerNode, pickFooterText, type FooterLayout, type FooterNode, type FooterSection, type FooterText } from '../surfaces/web/footerNode';

type Part = PagePart | undefined;
/** MF-106: the host's heart (the caller's favourite option id or null, the server action, the two names with {label}). */
export type ReportHeart = { favourite: string | null; action: (form: FormData) => void | Promise<void>; mark: string; marked: string };
const HEART_PATH = 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z';
const Heart = ({ s, heart }: { s: PageSection; heart: ReportHeart }): ReactElement => {
  const on = heart.favourite === s.id;
  // task-138 (MF-141; PLAN-138-v2 section 3.6, T14; dated 2026-12-20): the label part, else the title part (a renovation frame has no label); neither is refused.
  // Prior form: the label part's text, else the empty string.
  const named = one(s, 'label') ?? one(s, 'title');
  if (named === undefined) throw new Error(`ReportPage: option ${s.id} has neither a label nor a title part for its heart`);
  const name = (on ? heart.marked : heart.mark).replace('{label}', () => named.text);
  return (
    <form action={heart.action} className="flex justify-end">
      <input hidden readOnly name="favourite" value={on ? '' : s.id} />
      <button type="submit" data-heart={s.id} aria-pressed={on} aria-label={name} className="grid min-h-11 min-w-11 place-items-center rounded-full border border-report-button-border bg-report-button text-report-muted aria-pressed:text-report-amber-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-ink">
        <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-[22px] stroke-current ${on ? 'fill-current' : 'fill-none'}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={HEART_PATH} /></svg>
      </button>
    </form>
  );
};
// Important (trailing !): in Tailwind 4 the stylesheet order, not the class order, decides, so the slot's own type would otherwise win (design seat fold 1).
const PENDING = 'text-[14px]/[20px]! font-normal! text-report-quiet! normal-case! tracking-normal!';
const all = (s: PageSection, role: string): PagePart[] => s.parts.filter((p) => p.role === role);
const one = (s: PageSection, role: string): Part => s.parts.find((p) => p.role === role);
const pending = (p: Part): boolean => p?.kind === 'pending';
// task-484 (MF-106): one element drawn from several parts (the address: number, street, city; Frontage × depth: frontage, "×", depth) is one line of
// those parts in table order, joined with nothing of its own (the spaces, the comma and the "×" are page texts). The parts of one About this lot row
// are the value parts whose brief is the row label's element id or a sub-id of it (F3 -> F3.1, F3.2, F3.3).
const ofRow = (label: PagePart) => (v: PagePart): boolean => v.brief === label.brief || v.brief.startsWith(`${label.brief}.`);
const Line = ({ ps }: { ps: PagePart[] }): ReactElement => (
  <>{ps.map((p, i) => <Fragment key={`${p.brief}-${i}`}><T p={p} /></Fragment>)}</>
);

// task-519 (MF-122): `hidden` hides a part from assistive tech only (the strip's Swipe or Scroll word and the variance arrow; the arrow's screen-reader word is its own part).
const T = ({ p, className = '', as = 'span', id, hidden }: { p: Part; className?: string; as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'dt' | 'dd' | 'li'; id?: string; hidden?: boolean }): ReactElement | null => {
  if (!p) return null;
  const Tag = as;
  return (
    <Tag id={id} aria-hidden={hidden ? 'true' : undefined} data-part={p.role} data-kind={p.kind} data-pending={pending(p) ? 'true' : undefined} className={pending(p) ? `${className} ${PENDING}` : className}>
      {p.text}
    </Tag>
  );
};

// task-522 (MF-127): `sub` names a role whose parts (B9.14.1 "(estimated)") are drawn under the row's value, joined to the row by brief only (ofRow);
// the k-th label keeps the k-th value, so a sub part never shifts the pairing of later rows.
const Rows = ({ s, label, value, sub }: { s: PageSection; label: string; value: string; sub?: string }): ReactElement => {
  const ls = all(s, label);
  const vs = all(s, value);
  const ss = sub ? all(s, sub) : [];
  return (
    <dl className="m-0 grid">
      {ls.map((l, i) => {
        const mine = ss.filter(ofRow(l));
        return (
          <div key={`${l.brief}-${l.role}-${l.text}`} className="flex justify-between gap-3 border-b border-report-line py-2">
            <T p={l} as="dt" className="text-[14px]/[20px] text-report-muted" />
            {mine.length === 0 ? (
              <T p={vs[i]} as="dd" className="m-0 text-right text-[14px]/[20px] font-semibold tabular-nums" />
            ) : (
              <dd className="m-0 text-right">
                <T p={vs[i]} className="block text-[14px]/[20px] font-semibold tabular-nums" />
                {mine.map((x, j) => <T key={`${x.brief}-${j}`} p={x} className="block text-[12px]/[16px] font-normal text-report-quiet" />)}
              </dd>
            )}
          </div>
        );
      })}
    </dl>
  );
};

// task-522 (MF-127 commit 2; RR-0794: draft v3 B-current.html:1810 and :1845 number the notes): the size sheet notes, every size.panel.notes part in table
// order, as an ordered list the browser numbers; no part, no list.
const Notes = ({ ps }: { ps: PagePart[] }): ReactElement | null =>
  ps.length === 0 ? null : (
    <ol className="m-0 list-decimal pl-5">
      {ps.map((p, i) => <T key={`${p.brief}-${i}`} p={p} as="li" className="text-[14px]/[20px] text-report-ink" />)}
    </ol>
  );

// task-553 (MF-140; RR-1192 item 3, RR-1195; draft v4 candidate 5 :640, :655, :1840, RR-1070): the How? steps of the Building bigger sheet, every
// bigger.how.steps part in table order, as an ordered list: each step a 36 px round amber-soft circle holding its glyph (document, speech bubble, check:
// the mock's three paths, in step order) with a 17 px amber-ink dot at its top left whose number is the browser list counter (no numeral in code, fe.05),
// then the step text 8 px lower. The circle is hidden from assistive tech; the list numbers the steps. No part, no list.
const STEP_PATHS = ['M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4', 'M4 5h16v10H9l-5 4zM8 9h8M8 12h5', 'M5 12l5 5L20 7'];
const Steps = ({ ps }: { ps: PagePart[] }): ReactElement | null =>
  ps.length === 0 ? null : (
    <ol data-steps className="m-0 grid list-none gap-3 p-0 [counter-reset:step]">
      {ps.map((p, i) => (
        <li key={`${p.brief}-${i}`} className="flex items-start gap-3 [counter-increment:step]">
          <span aria-hidden="true" className="relative grid size-9 flex-none place-items-center rounded-full bg-report-amber-soft text-report-amber-ink">
            <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={STEP_PATHS[i]} /></svg>
            <span data-step-dot className="absolute -left-[3px] -top-[3px] h-[17px] min-w-[17px] rounded-full bg-report-amber-ink px-1 text-center text-[11px]/[17px] font-bold text-report-card ring-2 ring-report-card before:content-[counter(step)]" />
          </span>
          <T p={p} className="pt-2 text-[14px]/[20px] text-report-ink" />
        </li>
      ))}
    </ol>
  );
// task-553 (MF-140): the Building bigger sheet body: the title (bigger.how.h, in the size sheet heading's class), the steps and the note (bigger.how.note,
// in the class the steps line had). Each draws nothing for a missing part (T and Steps return null).
const HowBody = ({ s, titleId }: { s: PageSection; titleId: string }): ReactElement => (
  <div className="grid gap-3">
    <T p={one(s, 'bigger.how.h')} as="h4" id={titleId} className="my-1 text-[14px]/[20px] font-semibold text-report-muted" />
    <Steps ps={all(s, 'bigger.how.steps')} />
    <T p={one(s, 'bigger.how.note')} as="p" className="m-0 text-[14px]/[20px] text-report-muted" />
  </div>
);

const Badge = ({ p }: { p: Part }): ReactElement | null =>
  p ? <T p={p} className="absolute -top-[11px] left-1/2 -translate-x-1/2 whitespace-nowrap md:left-4 md:translate-x-0 rounded-full bg-report-tile px-2 py-[2px] text-[11px]/[16px] font-semibold text-report-dim shadow-[0_0_0_1px_var(--color-report-line)]" /> : null;

// task-138 (MF-141; PLAN-138-v2 section 3.1, T15; dated 2026-12-20): `named` is a renovation tile's suffix part, whose text the server built as the spoken name
// of the button ("See details: Back"): it is the control's name in an sr-only span and the visible words are hidden from assistive tech, so the name is read once.
const SeeWords = ({ see, named }: { see: Part; named: Part }): ReactElement => (
  <>
    <span data-label aria-hidden={named ? true : undefined}>{see?.text}</span>
    {named ? <span data-part={named.role} data-named className="sr-only">{named.text}</span> : null}
  </>
);
const PanelButton = ({ panelId, see, hide, count, open, named }: { panelId: string; see: Part; hide: Part; count: Part; open: boolean; named?: Part }): ReactElement | null => {
  if (open) return null;
  return (
    <button
      type="button" data-toggle="panel" aria-expanded="false" aria-controls={panelId} data-closed-label={see?.text} data-open-label={hide?.text}
      className="mt-[10px] inline-flex min-h-11 items-center justify-center gap-1 self-end justify-self-stretch whitespace-nowrap rounded-full border border-report-button-border bg-report-button px-2 text-[13px]/[18px] font-semibold text-report-ink aria-expanded:border-report-amber-ink aria-expanded:bg-report-amber-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber"
    >
      <SeeWords see={see} named={named} />
      {count && !pending(count) ? <span data-part={count.role} className="inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-report-amber px-1 text-[11px]/[18px] font-bold text-report-count-ink">{count.text}</span> : null}
    </button>
  );
};

// MF-83 (FE-43, FE-36): with details_view: sheet the See details control is a ROUTE (a link to #<option>/<panel>), not a toggle; the island opens the dialog of that address.
const PanelLink = ({ route, see, count, named }: { route: string; see: Part; count: Part; named?: Part }): ReactElement => (
  <a
    href={route} data-detail="open" aria-haspopup="dialog"
    className="mt-[10px] inline-flex min-h-11 items-center justify-center gap-1 self-end justify-self-stretch whitespace-nowrap rounded-full border border-report-button-border bg-report-button px-2 text-[13px]/[18px] font-semibold text-report-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber"
  >
    <SeeWords see={see} named={named} />
    {count && !pending(count) ? <span data-part={count.role} className="inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-report-amber px-1 text-[11px]/[18px] font-bold text-report-count-ink">{count.text}</span> : null}
  </a>
);

// One detail dialog (MF-83): the existing panel parts in the existing sheet look, its own address, Back (a link to the option) closes it.
const Detail = ({ route, optionId, title, back, children }: { route: string; optionId: string; title: string; back: Part; children: ReactElement }): ReactElement => (
  <dialog data-detail="sheet" data-route={route} aria-labelledby={`${title}`} className="mx-auto mb-0 mt-auto max-h-[100dvh] overflow-y-auto w-full max-w-[430px] rounded-t-[20px] border border-b-0 border-report-outer-border bg-report-inner p-0 text-report-ink backdrop:bg-report-scrim">
    <div className="grid gap-3 px-4 pb-6 pt-3">
      <div aria-hidden="true" className="h-1 w-10 justify-self-center rounded-sm bg-report-button-border" />
      {children}
      <a href={`#${optionId}`} data-detail="close" className="grid min-h-11 place-items-center rounded-xl border border-report-line text-[15px]/[20px] font-semibold text-report-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">{back?.text}</a>
    </div>
  </dialog>
);

// task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 rulings 1 and 4; RR-1070, RR-1068, RR-1018; B5:102-103, :265): from 768 px the key
// tile is left-aligned with its pill at left 16, padded 24/16/16, the unit tile 24 below the pair (row gap 0, column gap 12); below 768 px it is as built.
// task-132 (MF-119 C2; RR-0632; plan 2.5): `panel` names the details panel the tile opens (its route #<option>/<panel> and its Hide label <panel>.panel.hide);
// it is the tile's own prefix except on the Option 4 Suite Size box, whose See details opens the size panel.
const Tile = ({ s, pre, panel = pre, panelId, open, wide = false, sheet = false }: { s: PageSection; pre: string; panel?: string; panelId?: string | undefined; open: boolean; wide?: boolean; sheet?: boolean }): ReactElement => (
  <div data-tile={pre} className={`relative grid content-start justify-items-center gap-[2px] rounded-xl border border-report-tile-border bg-report-tile px-3 pb-3 pt-[18px] text-center md:justify-items-start md:px-4 md:pb-4 md:pt-6 md:text-left ${wide ? 'col-span-2 mt-3 md:mt-6' : ''}`}>
    <Badge p={one(s, `${pre}.badge`)} />
    <div className="grid min-h-[38px] text-[14px]/[20px] font-semibold text-report-ink">
      <T p={one(s, `${pre}.label`)} />
      <T p={one(s, `${pre}.sub`)} className="text-[12px]/[16px] font-normal text-report-quiet" />
    </div>
    {/* D-J (operator 2026-11-11): the number and its unit are two server-formatted parts; the unit takes the smaller v21 unit style (13/18, report-dim). */}
    <div className="mt-2 text-[26px]/[30px] font-bold tracking-[-0.01em] tabular-nums md:text-[34px]/[40px]">
      <T p={one(s, `${pre}.value`)} />
      {one(s, `${pre}.unit`) ? <>{' '}<T p={one(s, `${pre}.unit`)} className="text-[13px]/[18px] font-semibold tracking-normal text-report-dim" /></> : null}
    </div>
    <T p={one(s, `${pre}.m2`) ?? one(s, `${pre}.rate`)} as="div" className="text-[12px]/[16px] text-report-quiet" />
    {panelId && sheet ? <PanelLink route={`#${s.id}/${panel}`} see={one(s, `${pre}.button`)} count={one(s, `${pre}.count`)} named={one(s, `${pre}.suffix`)} /> : panelId ? <PanelButton panelId={panelId} see={one(s, `${pre}.button`)} hide={one(s, `${panel}.panel.hide`)} count={one(s, `${pre}.count`)} open={open} named={one(s, `${pre}.suffix`)} /> : null}
  </div>
);

const H5 = ({ p }: { p: Part }): ReactElement => <T p={p} as="h5" className="mb-2 mt-4 text-[13px]/[18px] font-semibold uppercase tracking-[.06em] text-report-soft" />;

const HideButton = ({ p, open }: { p: Part; open: boolean }): ReactElement | null =>
  open ? null : (
    <button type="button" data-toggle="hide" className="mb-2 mt-3 min-h-11 w-full rounded-xl border border-report-line bg-transparent text-[15px]/[20px] font-semibold text-report-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">
      {p?.text}
    </button>
  );

// task-520 (MF-125, FE-68; RR-1070 draft v4 candidate 5 :1821 and :1856, its CSS :120-132 and :437-440; Spec 90 section 9 and Engineering Standards 1.1, 44 px
// targets; FE-45 device state): the By-laws that apply list, drawn from the parts the server built (bylaws.*), in their order. The chips are native buttons in
// one sticky row that scrolls sideways (flex none, overflow-x auto, each at least 44 px high); All is pressed on open; a tap goes through the page's one
// delegated handler (ReportPageToggles.tsx, data-toggle chip), which marks the chip pressed and hides the other groups. Each row shows its label with the clause
// under it (small) and its value to the right, at every width (no 768 px mode). The page counts and sorts nothing: every count is a part the server built.
const BYLAW_CATS = ['size', 'setbacks', 'coverage', 'units', 'overlays'];
const Bylaws = ({ s, id }: { s: PageSection; id: string }): ReactElement | null => {
  const heading = one(s, 'bylaws.heading');
  if (!heading) return null;
  const chip = (cat: string): ReactElement | null => {
    const label = one(s, `bylaws.chip.${cat}`);
    if (!label) return null;
    return (
      <button key={cat} type="button" data-toggle="chip" data-cat={cat} aria-pressed={cat === 'all' ? 'true' : 'false'} aria-controls={id}
        className="inline-flex min-h-[44px] flex-none items-center gap-[6px] rounded-full border border-report-tile-border bg-report-card px-[14px] text-[14px]/[20px] font-semibold text-report-muted aria-pressed:bg-report-ink aria-pressed:text-report-card">
        <T p={label} />
        <T p={one(s, `bylaws.chip_n.${cat}`)} className="font-normal tabular-nums" />
      </button>
    );
  };
  return (
    <div id={id} data-bylaws className="mt-4 grid gap-3">
      <T p={heading} as="h5" className="m-0 px-1 text-[12px]/[16px] font-semibold uppercase tracking-[.06em] text-report-soft" />
      <div data-chips className="sticky top-0 z-[2] -mx-4 flex gap-2 overflow-x-auto bg-report-tile px-4 py-2 [scrollbar-width:none]">
        {['all', ...BYLAW_CATS].map(chip)}
      </div>
      {BYLAW_CATS.map((cat) => {
        const rows = [...new Set(s.parts.filter((p) => p.role === `bylaws.row.${cat}.label`).map((p) => p.brief))];
        return (
          <div key={cat} data-cat={cat} className="rounded-2xl border border-report-tile-border bg-report-card px-4">
            <p className="m-0 flex items-baseline justify-between gap-3 pb-[10px] pt-[14px] text-[15px]/[20px] font-semibold text-report-ink">
              <T p={one(s, `bylaws.group.${cat}`)} />
              <T p={one(s, `bylaws.group_n.${cat}`)} className="text-[13px]/[18px] font-medium text-report-soft tabular-nums" />
            </p>
            <ul className="m-0 list-none p-0">
              {rows.map((b) => {
                const of = (part: string): Part => s.parts.find((p) => p.brief === b && p.role === `bylaws.row.${cat}.${part}`);
                return (
                  <li key={b} data-bylaw-row className="flex min-h-[52px] items-start gap-3 border-t border-report-tile-border py-[14px] first:border-t-0">
                    <span className="min-w-0 flex-1 text-[15px]/[22px] text-report-muted">
                      <T p={of('label')} />
                      <T p={of('clause')} className="block text-[13px]/[18px] text-report-soft" />
                    </span>
                    <T p={of('value')} className="max-w-[55%] flex-[0_1_auto] text-right text-[15px]/[22px] font-semibold text-report-ink" />
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

const SizePanel = ({ s, id, open }: { s: PageSection; id: string; open: boolean }): ReactElement => (
  <div data-panel id={id} hidden={!open} className="mx-[2px] rounded-[14px] border border-report-tile-border bg-report-tile px-4 pb-2 pt-3">
    <T p={one(s, 'size.panel.h')} as="h4" className="my-1 text-[14px]/[20px] font-semibold text-report-muted" />
    <T p={one(s, 'size.panel.why')} as="p" className="mb-1 mt-0 text-[14px]/[20px] text-report-muted" />
    <H5 p={one(s, 'size.panel.notes_h')} />
    <Notes ps={all(s, 'size.panel.notes')} />
    <H5 p={one(s, 'size.panel.all')} />
    <Rows s={s} label="size.row.label" value="size.row.value" sub="size.row.sub" />
    <Bylaws s={s} id={`${id}-bylaws`} />
    <T p={one(s, 'size.panel.ver')} as="p" className="mb-0 mt-[10px] text-[13px]/[18px] text-report-soft" />
    <HideButton p={one(s, 'size.panel.hide')} open={open} />
  </div>
);

const CostPanel = ({ s, id, open }: { s: PageSection; id: string; open: boolean }): ReactElement => (
  <div data-panel id={id} hidden={!open} className="mx-[2px] rounded-[14px] border border-report-tile-border bg-report-tile px-4 pb-2 pt-3">
    <T p={one(s, 'cost.panel.h')} as="h4" className="my-1 text-[14px]/[20px] font-semibold text-report-muted" />
    <Rows s={s} label="cost.row.label" value="cost.row.value" />
    <T p={one(s, 'cost.panel.note')} as="p" className="mb-2 mt-0 text-[13px]/[18px] text-report-quiet" />
    <T p={one(s, 'cost.panel.ver')} as="p" className="mb-0 mt-[10px] text-[13px]/[18px] text-report-soft" />
    <HideButton p={one(s, 'cost.panel.hide')} open={open} />
  </div>
);

const QA = ({ children, labelId }: { children: ReactElement[]; labelId: string }): ReactElement => (
  <section aria-labelledby={labelId} className="relative grid gap-[10px] rounded-xl border border-report-tile-border bg-report-tile px-[14px] pb-[14px] pt-[18px]">{children}</section>
);

// MF-83 group 2 (FE-42): the lot view, drawn from the server's coordinates (a 0..1000 frame) with no geometry of its own. The label, the one outline-state note and the one
// caption are parts; an option with no drawing part (data absent, fail closed) draws nothing. Edge classes only choose a stroke class.
const EDGE_STROKE: Record<string, string> = { front: 'stroke-report-amber-ink', side: 'stroke-report-ink', rear: 'stroke-report-muted' };
const pts = (ring: number[][]): string => ring.map((p) => p.join(',')).join(' ');
const LotView = ({ s }: { s: PageSection }): ReactElement | null => {
  const d = one(s, 'lotview.above');
  if (!d?.drawing) return null;
  const g = d.drawing;
  return (
    <figure data-lotview={g.state} className="m-0 mx-[2px] grid gap-2 rounded-[14px] border border-report-tile-border bg-report-tile p-3">
      <T p={d} as="div" className="text-[13px]/[18px] font-semibold text-report-muted" />
      <svg viewBox="0 0 1000 1000" role="img" aria-label={d.text} className="h-auto w-full">
        <polygon data-part="lotview.outline" points={pts(g.outline)} className="fill-report-card stroke-report-line" strokeWidth="4" />
        {g.envelope ? <polygon data-part="lotview.envelope" points={pts(g.envelope)} className="fill-report-amber-soft stroke-report-amber-ink" strokeWidth="4" strokeDasharray="16 10" /> : null}
        {g.footprint ? <polygon data-part="lotview.footprint" points={pts(g.footprint)} className="fill-report-sky stroke-report-ink" strokeWidth="4" /> : null}
        {g.edges.map((e, i) => <line key={i} data-edge={e.class} x1={e.line[0]![0]} y1={e.line[0]![1]} x2={e.line[1]![0]} y2={e.line[1]![1]} className={EDGE_STROKE[e.class]} strokeWidth="8" />)}
      </svg>
      <T p={one(s, 'lotview.note')} as="p" className="m-0 text-[13px]/[18px] text-report-muted" />
      <T p={one(s, 'lotview.caption')} as="p" className="m-0 text-[12px]/[16px] text-report-soft" />
    </figure>
  );
};

// task-497 (MF-113; RR-0652 (f) the fitted house; RR-0703 item 4 reuse): a face of the option (From above, From the side) is its label and label/value rows in
// the existing row form inside the lot view's frame classes; a div, not a figure (the MF-38 empty-image lock). Mobile-first: no width of its own (F20).
// task-525 (MF-135; plan C7 (b) and (d); RR-1018; B5:1106 the picture box aspect-ratio 400/206): the From the side face also draws the option's saved side
// picture, in its two framings as the main picture (Frames' leaf PictureImg: a failed load removes it, fe.54), only when the server built the view.picture
// part AND sent the option's side picture (no picture, no part: fe.41). No caption chip (B5:1106 draws none); the face's own label names it.
// task-525 (MF-135 C7, the label commit; RR-1081 item 3, card Q5; grounder Sonnet-PhoneLabel-G525 (web parity); B5:1106 and the .lbl9 rules :507-509, :529-531):
// the From the side labels over the side picture, at the server's places: each a positioned span (inline left and top, the server's percent strings, as B5:1106
// places them) anchored by a closed class table (the tuner's anchors), holding the label's word part and its value part (Storeys: the bold number, then the word;
// Height and Main wall height: the word, then the bold value); the leader lines in one svg with the server's percent coordinates, hidden from assistive tech.
// A label is drawn only when its value part, its word part and its place are all there (buildPage keeps the parts only for a shown label with a value).
const LABEL_NAMES = ['storeys', 'height', 'wall'] as const;
const ANCHOR: Record<string, string> = { 'left middle': '-translate-y-1/2', centre: '-translate-x-1/2 -translate-y-1/2', 'right middle': '-translate-x-full -translate-y-1/2' };
const LABEL_PILL = 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-full bg-report-card px-[9px] py-[2px] text-[13px]/[18px] font-medium text-report-muted shadow-report-small ring-1 ring-report-line';
const LABEL_KEY = 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-full bg-report-card px-3 py-1 text-[15px]/[20px] font-semibold text-report-ink shadow-report-small ring-1 ring-report-line';
const SideLabelLayer = ({ s, labels }: { s: PageSection; labels: SideLabels }): ReactElement => (
  <>
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] size-full overflow-visible">
      {LABEL_NAMES.map((k) => {
        const l = labels[k];
        return l?.from_across !== undefined && one(s, `view.label.${k}`) ? <line key={k} data-side-line={k} x1={l.from_across} y1={l.from_down} x2={l.to_across} y2={l.to_down} className="stroke-report-muted" strokeWidth="1" vectorEffect="non-scaling-stroke" /> : null;
      })}
    </svg>
    {LABEL_NAMES.map((k) => {
      const l = labels[k];
      const v = one(s, `view.label.${k}`);
      const w = one(s, `view.word.${k}`);
      if (!l || !v || !w) return null;
      return (
        <span key={k} data-side-label={k} className={`pointer-events-none absolute z-[2] ${ANCHOR[l.anchor] ?? ''}`} style={{ left: l.across, top: l.down }}>
          {k === 'storeys' ? (
            <span className={LABEL_KEY}><T p={v} className="text-[17px] font-bold tabular-nums text-report-amber-ink" /><T p={w} /></span>
          ) : (
            <span className={LABEL_PILL}><T p={w} /><T p={v} className="font-bold tabular-nums text-report-ink" /></span>
          )}
        </span>
      );
    })}
  </>
);
const Face = ({ s, view, side, now }: { s: PageSection; view: 'above' | 'side'; side?: SideView | undefined; now?: number }): ReactElement | null => {
  const label = one(s, `${view}.label`);
  const pic = view === 'side' && side !== undefined && now !== undefined && one(s, 'view.picture') !== undefined ? framesOf(side, now) : [];
  if (!label && pic.length === 0) return null;
  return (
    <div data-view={view} className="m-0 mx-[2px] grid gap-2 rounded-[14px] border border-report-tile-border bg-report-tile p-3">
      <T p={label} as="div" className="text-[13px]/[18px] font-semibold text-report-muted" />
      {pic.length ? (
        <div data-side-picture className={`relative aspect-[400/206] overflow-hidden rounded-[10px] ${STAGE}`}>
          {pic.map((f) => <PictureImg key={f.frame} frame={f.frame} field={side?.field ?? ''} src={f.src} alt={f.alt} figure={`absolute inset-0 m-0 ${SHOWN[f.frame]}`} img={TILE_IMG} captionClass={CAPTION_CHIP} />)}
          {side?.labels ? <SideLabelLayer s={s} labels={side.labels} /> : null}
        </div>
      ) : null}
      <Rows s={s} label={`${view}.row.label`} value={`${view}.row.value`} />
    </div>
  );
};

// task-519 (MF-122; RR-0794 draft v3, the operator 2026-11-10 "swieable sideways will work better"; RR-0667 ASK 2, existing pieces only): the neighbours
// project strip. The strip name (nbr.region) names a focusable scroll region; the cards are the parts of one brief B15.n each, in the order built; a card's
// lines are its label/from/arrow/screen-reader word/to parts, read in step. One sideways row at every width (flex-nowrap, no breakpoint class): at 375 px a
// card is 80% of the row (v3's 280 px cap) so the next card peeks; the row scrolls inside the option card, with a right-edge fade. The description is the
// whole City text, clamped to three lines by a class only. No cost and no link: a card part is only ever a text.
const CHEVRON_PATH = 'm9 18 6-6-6-6';
const ProjectCard = ({ ps }: { ps: PagePart[] }): ReactElement => {
  const of = (role: string): PagePart[] => ps.filter((p) => p.role === role);
  const [froms, arrows, words, tos] = [of('nbr.card.row.from'), of('nbr.card.row.arrow'), of('nbr.card.row.arrow_sr'), of('nbr.card.row.to')];
  return (
    <article data-card={ps[0]?.brief} className="grid w-[80%] max-w-[280px] shrink-0 snap-start md:basis-[260px] content-start gap-1 rounded-xl border border-report-tile-border bg-report-card p-3 text-[13px]/[18px] text-report-ink">
      <T p={of('nbr.card.address')[0]} as="h4" className="m-0 text-[14px]/[20px] font-semibold" />
      <div className="flex flex-wrap gap-x-1 text-report-muted">
        <T p={of('nbr.card.decision')[0]} className="font-semibold" />
        <T p={of('nbr.card.date')[0]} />
      </div>
      <T p={of('nbr.card.desc')[0]} as="p" className="m-0 line-clamp-3 text-report-muted" />
      {of('nbr.card.row.label').map((l, i) => (
        <p key={`${l.brief}-${i}`} data-card-line className="m-0 flex flex-wrap gap-x-1">
          <T p={l} className="font-semibold" />
          <T p={froms[i]} className="tabular-nums" />
          <T p={arrows[i]} hidden />
          <T p={words[i]} className="sr-only" />
          <T p={tos[i]} className="tabular-nums" />
        </p>
      ))}
      {of('nbr.card.area_label').length ? (
        <p className="m-0 flex flex-wrap gap-x-1">
          <T p={of('nbr.card.area_label')[0]} className="text-report-muted" />
          <T p={of('nbr.card.area')[0]} className="font-semibold tabular-nums" />
        </p>
      ) : null}
    </article>
  );
};
// task-485 (MF-130; RR-0986 (3), RR-0923 (a); departure ruling 6, AC #4): an option's picture in its two framings. Below 768 px the phone-framed picture
// (the image itself), from 768 px the desktop-framed one (its desktop member), each only when the server sent it and its link has not expired; a width
// with no picture for its frame shows the MF-38 empty state, never the other frame. Each frame is one PictureImg (the client leaf that removes a picture
// whose load fails, fe.54). The page compares only times (the link's expires_at against now); it computes nothing.
type Frame = { frame: 'phone' | 'desktop'; src: string; alt: string };
const SHOWN: Record<Frame['frame'], string> = { phone: 'md:hidden', desktop: 'hidden md:block' };
const live = (at: string | undefined, now: number): boolean => at === undefined || Date.parse(at) > now;
const framesOf = (im: ViewImage | undefined, now: number): Frame[] => [
  ...(im?.src !== undefined && im.alt !== undefined && live(im.expires_at, now) ? [{ frame: 'phone' as const, src: im.src, alt: im.alt }] : []),
  ...(im?.desktop && live(im.desktop.expires_at, now) ? [{ frame: 'desktop' as const, src: im.desktop.src, alt: im.desktop.alt }] : []),
];
// The box picture: contained in the B5 insets (6/4/18, from 768 px 12/16/24; B5:89, :261), with the caption chip bottom right (B5:93).
const BOX_IMG = 'absolute left-[4px] right-[4px] top-[6px] bottom-[18px] h-[calc(100%-24px)] w-[calc(100%-8px)] object-contain md:left-[16px] md:right-[16px] md:top-[12px] md:bottom-[24px] md:h-[calc(100%-36px)] md:w-[calc(100%-32px)]';
const CAPTION_CHIP = 'absolute bottom-2 right-3 z-[2] m-0 text-[13px]/[18px] font-medium text-report-soft';
// A glance or box tile picture: the whole tile, no caption, no alt of its own (the item's link text names the option).
const TILE_IMG = 'block h-full w-full object-contain';
const Frames = ({ im, now, tile }: { im: ViewImage | undefined; now: number; tile?: boolean }): ReactElement => (
  <>
    {framesOf(im, now).map((f) => (
      <PictureImg key={f.frame} frame={f.frame} field={im?.field ?? ''} src={f.src} alt={tile ? '' : f.alt} figure={`absolute inset-0 m-0 ${SHOWN[f.frame]}`} img={tile ? TILE_IMG : BOX_IMG} caption={tile ? undefined : im?.caption} captionClass={CAPTION_CHIP} />
    ))}
  </>
);
const Strip = ({ s, labelId }: { s: PageSection; labelId: string }): ReactElement | null => {
  const region = one(s, 'nbr.region');
  const cards = s.parts.filter((p) => p.role.startsWith('nbr.card.'));
  if (!region || cards.length === 0) return null;
  const briefs = [...new Set(cards.map((p) => p.brief))];
  return (
    <>
      <T p={region} id={labelId} className="sr-only" />
      <div role="region" aria-labelledby={labelId} tabIndex={0} data-strip className="flex flex-nowrap items-start gap-[10px] overflow-x-auto snap-x snap-mandatory pb-1 [mask-image:linear-gradient(to_right,black_88%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">
        {briefs.map((b) => <ProjectCard key={b} ps={cards.filter((p) => p.brief === b)} />)}
      </div>
    </>
  );
};

// task-525 (MF-135; RR-1011 item 2, RR-1012 item 2, RR-0621, RR-0874, RR-1079 item 2; RR-1070 draft v4 candidate 5 B5:301-337, :464-466, :1092-1101 as a
// Reading of what it draws): the concept gallery behind the option's main picture. Drawn only when the server built the gallery parts (gal_<o> true) and
// the page carries the option's signed concepts; otherwise the box is task-485's, unchanged. The track reuses the neighbour strip's sideways snap row (no
// carousel library, Spec 126:75, fe.46); slide 1 is the main picture (or the empty stage) with See concepts, then one slide per concept in position order,
// each with its caption chip and, where the server built a See blueprint part (BP.i for slide GAL.i), a link to that concept's blueprint sheet. The server's
// parts carry every text, the spoken slide names and each slide's counter text; the page writes slide 1's state (Previous disabled, inset hidden, count
// 1 / n) and each slide's data-first, data-last and data-count, and the island copies them (ReportPageToggles.tsx): no slide is counted here (FE-05).
const STAGE = 'bg-report-stage bg-[radial-gradient(120%_95%_at_26%_8%,var(--color-report-stage-hi)_0%,var(--color-report-stage-mid)_48%,var(--color-report-stage-lo)_100%)]';
const GAL_TRACK = 'absolute inset-0 flex flex-nowrap gap-2 overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain rounded-[18px] [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-report-amber-ink';
const GAL_SLIDE = 'report-gal-slide group relative m-0 h-full w-[calc(100%-40px)] flex-none snap-start overflow-hidden rounded-[18px] last:snap-end';
const GAL_NAV = 'absolute top-[62%] z-[3] -mt-[22px] grid size-11 place-items-center rounded-full border-0 bg-report-card text-report-ink shadow-report-card disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber-ink md:top-1/2';
// task-525 C5 (MF-135, dated 2026-12-11; plan section 2): the gallery controls' shadows, B5 .gnav and .dock --sh-2 (:323, :327), .hint --sh-1 (:332).
// See concepts and See blueprint: a 44 px high hit area with the pill drawn 7 px inside it (B5:332), bottom left at touch widths, right for a fine pointer (B5:331, :336).
const GAL_HINT = 'absolute bottom-2 left-3 z-[3] inline-flex min-h-11 items-center gap-[2px] border-0 bg-transparent px-2 text-[13px]/[18px] font-semibold text-report-ink no-underline before:absolute before:inset-y-[7px] before:inset-x-0 before:-z-[1] before:rounded-full before:bg-report-card before:shadow-report-small pointer-fine:left-auto pointer-fine:right-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber-ink';
const GAL_COUNT = 'absolute right-[52px] top-3 z-[3] m-0 rounded-full bg-report-card px-[9px] py-[3px] text-[12px]/[16px] font-semibold text-report-soft tabular-nums';
const GAL_CAPTION = 'absolute bottom-2 left-3 z-[2] m-0 rounded-full bg-report-card px-[10px] py-[3px] text-[12px]/[16px] font-medium text-report-soft opacity-0 group-data-[current]:opacity-100 pointer-fine:left-auto pointer-fine:right-3';
const PREV_PATH = 'M10 3L5 8l5 5';
const NavIcon = ({ flip }: { flip?: boolean }): ReactElement => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 fill-none stroke-current${flip ? ' rotate-180' : ''}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={PREV_PATH} /></svg>
);
/** The slide briefs GAL.i in the order built (slide 1 first). */
const slideBriefs = (s: PageSection): string[] => [...new Set(s.parts.filter((p) => p.brief.startsWith('GAL.')).map((p) => p.brief))];
const ofSlide = (s: PageSection, b: string, role: string): Part => s.parts.find((p) => p.brief === b && p.role === role);
/** The gallery is drawn only with the server's gallery parts AND the option's signed concepts (fe.41: no gallery is no part). */
const galleryOf = (s: PageSection, cs: ConceptView[] | undefined): boolean => Boolean(cs?.length) && one(s, 'gal.region') !== undefined && one(s, 'gal.slide.first') !== undefined;
/** The concept slides, each paired with its concept by order (both are in position order; the server built one slide per concept). */
const conceptSlides = (s: PageSection, cs: ConceptView[]): Array<{ b: string; c: ConceptView; bp: Part }> =>
  slideBriefs(s).filter((b) => ofSlide(s, b, 'gal.slide') !== undefined).flatMap((b, k) => {
    const c = cs[k];
    return c ? [{ b, c, bp: s.parts.find((p) => p.role === 'bp.button' && p.brief === b.replace('GAL.', 'BP.')) }] : [];
  });
const blueprintRoute = (s: PageSection, b: string): string => `#${s.id}/blueprints-${b.replace('GAL.', '')}`;
// C4 ruling 5 (grounder Sonnet-C4-G525): the chips end with B5's chevron in the amber ink (B5 :1094-1095, .chev :44, .hint .chev :333), the rail's path.
const GalChev = (): ReactElement => <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[14px] flex-none fill-none stroke-current text-report-amber-ink" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={RAIL_CHEVRON_PATH} /></svg>;
// C4 ruling 2: See blueprint is drawn only where its sheet exists (details as a sheet); an inline row (admin, pdf: plan section 11) draws the gallery without it.
const Gallery = ({ s, image, now, cs, sheet }: { s: PageSection; image: ViewImage | undefined; now: number; cs: ConceptView[]; sheet: boolean }): ReactElement => {
  const track = `${s.id}-gal`;
  const first = one(s, 'gal.slide.first') as PagePart;
  const last = [...slideBriefs(s)].reverse()[0];
  const flags = (b: string) => ({ 'data-slide': b, 'data-first': b === first.brief ? 'true' : undefined, 'data-last': b === last ? 'true' : undefined, 'data-count': ofSlide(s, b, 'gal.count')?.text });
  return (
    <div data-gallery={s.id} className="absolute inset-0">
      <div id={track} role="region" aria-roledescription="carousel" aria-label={one(s, 'gal.region')?.text} tabIndex={0} data-gal-track className={GAL_TRACK}>
        <div {...flags(first.brief)} data-current="true" role="group" aria-roledescription="slide" aria-label={first.text} className={`${GAL_SLIDE} ${STAGE}`}>
          <Frames im={image} now={now} />
          <button type="button" data-toggle="gal-concepts" aria-controls={track} className={GAL_HINT}>{one(s, 'gal.concepts')?.text}<GalChev /></button>
        </div>
        {conceptSlides(s, cs).map(({ b, c, bp }) => (
          <GallerySlide key={b} attrs={flags(b)} label={ofSlide(s, b, 'gal.slide')?.text ?? ''} className={`${GAL_SLIDE} bg-report-stage`} src={c.src} alt={c.alt} caption={ofSlide(s, b, 'gal.caption')?.text} captionClass={GAL_CAPTION}>
            {bp && sheet ? <a href={blueprintRoute(s, b)} data-detail="open" aria-haspopup="dialog" data-part={bp.role} className={GAL_HINT}>{bp.text}<GalChev /></a> : null}
          </GallerySlide>
        ))}
      </div>
      <button type="button" data-toggle="gal-dock" aria-controls={track} aria-label={one(s, 'gal.dock')?.text} hidden className={`report-gal-dock absolute left-3 top-3 z-[3] size-[68px] overflow-hidden rounded-[14px] border-0 p-0 shadow-report-card ${STAGE} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-report-amber-ink`}>
        <Frames im={image} now={now} tile />
      </button>
      <button type="button" data-toggle="gal-prev" aria-controls={track} aria-label={one(s, 'gal.prev')?.text} disabled className={`${GAL_NAV} left-3`}><NavIcon /></button>
      <button type="button" data-toggle="gal-next" aria-controls={track} aria-label={one(s, 'gal.next')?.text} className={`${GAL_NAV} right-3`}><NavIcon flip /></button>
      <p data-gal-count aria-live="polite" className={GAL_COUNT}>{ofSlide(s, first.brief, 'gal.count')?.text}</p>
    </div>
  );
};
// task-525 (RR-1079 item 2 "2, yees": the See details sheet with its own address, 430 px at every width; RR-0874 up to five, in position order): one Detail
// dialog per concept that has a See blueprint part, its route #<option>/blueprints-<i>, holding that concept's blueprints contained, each with its alt words
// under it. A blueprint that fails to load is removed; when the last one fails the sheet closes and its See blueprint comes off (BlueprintImg). C4 ruling 1
// (grounder Sonnet-C4-G525, 2026-12-11): Back takes its words from the option's own bp.back part (the existing text btn.hide_details), on o4 and o8 too.
const Blueprints = ({ s, cs, title }: { s: PageSection; cs: ConceptView[]; title: string }): ReactElement => (
  <>
    {conceptSlides(s, cs).filter(({ bp, c }) => bp && c.blueprints.length).map(({ b, c }) => (
      <Detail key={b} route={blueprintRoute(s, b)} optionId={s.id} title={title} back={one(s, 'bp.back')}>
        <div data-blueprints={b} className="grid gap-4">
          {c.blueprints.map((p) => <BlueprintImg key={p.asset_id} src={p.src} alt={p.alt} route={blueprintRoute(s, b)} />)}
        </div>
      </Detail>
    ))}
  </>
);
const Option = ({ s, open, image, now, sheet, heart, concepts, side }: { s: PageSection; open: boolean; image: ViewImage | undefined; now: number; sheet: boolean; heart?: ReportHeart | undefined; concepts?: ConceptView[] | undefined; side?: SideView | undefined }): ReactElement => {
  const id = (x: string): string => `${s.id}-${x}`;
  const how = one(s, 'bigger.how');
  const num = one(s, 'number');
  return (
    <article id={s.id} data-section="option" data-scenario={s.scenario} aria-labelledby={id('t')} className="grid gap-[14px] rounded-[20px] border border-report-outer-border bg-report-outer p-3 shadow-report-card">
      <div className="grid gap-3 pb-[14px]">
        {/* task-485 (MF-130; RR-0989, B5:95-96, :262; RR-1018 item 3; fe.63): the title row above the picture: the 28 px number badge (its number part; the
            label part is then visually hidden, the spoken "Option N"), the title, and the heart at its right. With no number part the label stays visible. */}
        <div data-title-row className="flex items-start gap-3">
          {num ? <T p={num} hidden className="grid size-7 flex-none place-items-center rounded-full bg-report-amber-soft text-[14px]/[18px] font-bold text-report-amber-ink md:mt-[2px]" /> : null}
          <div className="min-w-0 flex-1">
            <T p={one(s, 'label')} as="div" className={num ? 'sr-only' : 'text-[14px]/[18px] font-bold uppercase tracking-[.1em] text-report-option-label'} />
            <T p={one(s, 'title')} as="h2" id={id('t')} className="m-0 text-[22px]/[28px] font-bold tracking-[-.02em] text-report-ink [text-wrap:balance] md:text-[26px]/[32px]" />
          </div>
          {heart ? <Heart s={s} heart={heart} /> : null}
        </div>
        {/* task-485 (MF-130; RR-0989, B5:86-91, :261): the picture box, 204 px, radius 18, on the lit stage (its three stops), from 768 px 320 px, radius 16; the
            option's picture in its framing (Frames). With no picture for a width nothing is drawn in it there: no figure, no caption (MF-38, the ruled empty state). */}
        <div data-picture className={`relative h-[204px] overflow-hidden rounded-[18px] ${STAGE} md:h-[320px] md:rounded-[16px]`}>
          {galleryOf(s, concepts) ? <Gallery s={s} image={image} now={now} cs={concepts ?? []} sheet={sheet} /> : <Frames im={image} now={now} />}
          <T p={one(s, 'tag')} className="absolute bottom-3 left-4 z-[2] rounded-full bg-report-sky px-2 py-[2px] text-[12px]/[18px] font-semibold text-report-ink shadow-[0_0_0_1px_var(--color-report-line)]" />
        </div>
        <LotView s={s} />
        <Face s={s} view="above" />
        <Face s={s} view="side" side={side} now={now} />
        <T p={one(s, 'spec_label')} as="div" className="mx-[2px] mb-2 mt-[2px] text-[11px]/[14px] font-semibold uppercase tracking-[.08em] text-report-soft" />
        <div className="mx-[2px] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[10px] px-[2px] md:gap-x-3 md:gap-y-0">
          {/* task-484 (MF-106): a tile opens a details panel only when its option carries one (its See details part); Options 4 to 8 draw the frame only. */}
          <Tile s={s} pre="size" panelId={one(s, 'size.button') ? id('size') : undefined} open={open} sheet={sheet} />
          <Tile s={s} pre="cost" panelId={one(s, 'cost.button') ? id('cost') : undefined} open={open} sheet={sheet} />
          {/* task-132 (MF-119 C2): with a See details part (the Option 4 Suite Size box) the unit tile opens the size panel and sits in the pair; without one it is wide. */}
          {one(s, 'unit.value') ? <Tile s={s} pre="unit" panel="size" panelId={one(s, 'unit.button') && one(s, 'size.button') ? id('size') : undefined} open={open} sheet={sheet} wide={!one(s, 'unit.button')} /> : null}
        </div>
        {sheet ? (
          <>
            {one(s, 'size.button') ? <Detail route={`#${s.id}/size`} optionId={s.id} title={id('t')} back={one(s, 'size.panel.hide')}><SizePanel s={s} id={id('size')} open /></Detail> : null}
            {one(s, 'cost.button') ? <Detail route={`#${s.id}/cost`} optionId={s.id} title={id('t')} back={one(s, 'cost.panel.hide')}><CostPanel s={s} id={id('cost')} open /></Detail> : null}
            {galleryOf(s, concepts) ? <Blueprints s={s} cs={concepts ?? []} title={id('t')} /> : null}
          </>
        ) : (
          <>
            {one(s, 'size.button') ? <SizePanel s={s} id={id('size')} open={open} /> : null}
            {one(s, 'cost.button') ? <CostPanel s={s} id={id('cost')} open={open} /> : null}
          </>
        )}
      </div>
      {/* task-484: the variances block belongs to an option card that carries it (Options 1 to 3 today). */}
      {one(s, 'var_label') ? (
      <div className="grid gap-5 border-t border-report-outer-border px-[2px] pb-[2px] pt-4">
        <T p={one(s, 'var_label')} as="div" className="mb-1 text-[11px]/[14px] font-semibold uppercase tracking-[.08em] text-report-soft" />
        {/* task-138 (MF-141; RR-1222 item 2): the Can you build bigger? block only on an option that carries its question (the six renovation options carry none). */}
        {one(s, 'bigger.q') ? (
        <QA labelId={id('q')}>
          <T p={one(s, 'bigger.q')} as="h3" id={id('q')} className="m-0 text-[16px]/[22px] font-bold" />
          <div className="flex items-center justify-between gap-2 text-[15px]/[22px]">
            <T p={one(s, 'bigger.answer')} />
            {how && sheet ? (
              <a href={`#${s.id}/how`} data-detail="open" aria-haspopup="dialog" className="inline-grid min-h-11 flex-none place-items-center rounded-full border border-report-button-border bg-report-button px-[18px] text-[13px]/[18px] font-semibold text-report-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">{how.text}</a>
            ) : how && !open ? (
              <button type="button" data-toggle="how" aria-expanded="false" aria-controls={id('how')} className="min-h-11 flex-none rounded-full border border-report-button-border bg-report-button px-[18px] text-[13px]/[18px] font-semibold text-report-ink aria-expanded:border-report-amber-ink aria-expanded:bg-report-amber-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">
                {how.text}
              </button>
            ) : null}
          </div>
          {/* task-553 (MF-140): the How? body is the Building bigger sheet; its dialog is named by the sheet title when the option has one, else by the question. */}
          {how && sheet ? <Detail route={`#${s.id}/how`} optionId={s.id} title={one(s, 'bigger.how.h') ? id('how-h') : id('q')} back={one(s, 'size.panel.hide')}><div id={id('how')} data-how><HowBody s={s} titleId={id('how-h')} /></div></Detail> : how ? <div id={id('how')} hidden={!open} data-how><HowBody s={s} titleId={id('how-h')} /></div> : <></>}
        </QA>
        ) : null}
        {one(s, 'nbr.q') ? (
          <QA labelId={id('n')}>
            <T p={one(s, 'nbr.q')} as="h3" id={id('n')} className="m-0 text-[16px]/[22px] font-bold" />
            <T p={one(s, 'nbr.answer')} as="div" className="text-[15px]/[22px]" />
            {one(s, 'nbr.recent') ? (
              <div className="mt-1 flex items-center justify-between border-t border-report-outer-border pt-[10px] text-[12px]/[16px] font-semibold uppercase tracking-[.05em] text-report-dim">
                <T p={one(s, 'nbr.recent')} />
                {/* task-519 (MF-122): Swipe on a touch screen, Scroll on a pointer (a CSS media variant, no script), with a chevron; hidden from assistive tech. */}
                <span aria-hidden="true" data-swipe className="inline-flex items-center gap-1 font-normal normal-case tracking-normal text-report-quiet">
                  <T p={one(s, 'nbr.swipe')} className="hidden pointer-coarse:inline" />
                  <T p={one(s, 'nbr.scroll')} className="pointer-coarse:hidden" />
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[14px] fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={CHEVRON_PATH} /></svg>
                </span>
              </div>
            ) : <></>}
            <Strip s={s} labelId={id('strip')} />
          </QA>
        ) : null}
      </div>
      ) : null}
    </article>
  );
};

// MF-83 (FE-41): the option ids of a summary, from the parts that name an option (a lot reference part names none). task-521 (MF-126; fe.31): ONE item markup,
// drawn for the summary at the top and again in the This lot box, so the two lists read the same texts and link the same options.
const itemIds = (s: PageSection): string[] => [...new Set(s.parts.flatMap((p) => (p.option ? [p.option] : [])))];
// task-485 (MF-130; RR-0989; plan section 6 items 4 to 6): every item leads with a tile of its option's picture (the empty stage with no picture): in the
// glance a full-width tile 56 px high (104 px from 768 px; B5 .rc-th) above the texts, in the box (rail) a 72 x 52 tile at the left of the row (B5 .jth).
const SummaryItem = ({ s, o, image, now, rail = false }: { s: PageSection; o: string; image: ViewImage | undefined; now: number; rail?: boolean }): ReactElement => {
  const at = (role: string): Part => s.parts.find((p) => p.option === o && p.role === role);
  return (
    <a href={`#${o}`} data-item={o} className={`${rail ? 'grid grid-cols-[72px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-report-line bg-report-card p-2' : 'grid content-start gap-1 rounded-xl pb-1'} min-h-11 text-report-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber`}>
      <div data-tile className={rail ? 'relative h-[52px] w-[72px] overflow-hidden rounded-[10px] bg-report-stage' : 'relative h-[56px] overflow-hidden rounded-[10px] bg-report-stage md:h-[104px]'}>
        <Frames im={image} now={now} tile />
      </div>
      <div className="grid min-w-0 gap-[2px]">
        <T p={at('item.label')} as="span" className="text-[12px]/[16px] font-bold uppercase tracking-[.1em] text-report-option-label" />
        <T p={at('item.title')} as="span" className={rail ? 'text-[16px]/[22px] font-semibold' : 'text-[13px]/[16px] font-semibold md:text-[15px]/[20px]'} />
        <span className={rail ? 'text-[14px]/[20px] text-report-muted' : 'text-[13px]/[17px] text-report-muted'}>
          <T p={at('item.max')} />{at('item.max') ? ' ' : ''}<T p={at('item.value')} className="font-semibold text-report-ink tabular-nums" />{at('item.unit') ? ' ' : ''}<T p={at('item.unit')} />
        </span>
      </div>
    </a>
  );
};

// task-521 (MF-126; RR-0867 item 3, RR-0794: draft v3 B-current.html:270-278 and :1585-1595, the wide-web box): from 1100 px (68.75rem) a sticky box beside the
// report column, drawn from the summary's own parts: the list heading and the eight option items (SummaryItem), then This lot (the lot reference parts, each
// the text of About this lot's own part) and the All lot details link to that section. Hidden below 1100 px (one column, no box). The phone's close part is
// not drawn on the web (the web has no options sheet).
const RAIL_CHEVRON_PATH = 'M6 3l5 5-5 5';
const RAIL_H = 'mb-2 mt-0 text-[12px]/[16px] font-semibold uppercase tracking-[.06em] text-report-soft';
const Rail = ({ s, lotId, images, now }: { s: PageSection; lotId: string | undefined; images: PageView['images']; now: number }): ReactElement | null => {
  const head = one(s, 'list.heading');
  if (!head) return null;
  const vs = all(s, 'lot.value');
  return (
    <aside data-rail aria-labelledby="report-rail-t" className="hidden min-[68.75rem]:sticky min-[68.75rem]:top-6 min-[68.75rem]:grid min-[68.75rem]:max-h-[calc(100vh-48px)] min-[68.75rem]:gap-6 min-[68.75rem]:self-start min-[68.75rem]:overflow-auto min-[68.75rem]:rounded-[24px] min-[68.75rem]:bg-report-card min-[68.75rem]:p-6 min-[68.75rem]:shadow-report-card">
      <nav aria-labelledby="report-rail-t">
        <T p={head} as="h2" id="report-rail-t" className={RAIL_H} />
        <ol className="m-0 grid list-none gap-2 p-0">
          {itemIds(s).map((o) => <li key={o}><SummaryItem s={s} o={o} image={images?.[o]} now={now} rail /></li>)}
        </ol>
      </nav>
      {one(s, 'lot.heading') ? (
        <section aria-labelledby="report-rail-lot" className="border-t border-report-line pt-6">
          <T p={one(s, 'lot.heading')} as="h2" id="report-rail-lot" className={RAIL_H} />
          <dl className="m-0 grid">
            {all(s, 'lot.label').map((l) => (
              <div key={l.brief} className="flex flex-wrap justify-between gap-x-3 py-2">
                <T p={l} as="dt" className="text-[14px]/[20px] text-report-muted" />
                <dd className="m-0 text-[14px]/[20px] font-semibold text-report-ink"><Line ps={vs.filter(ofRow(l))} /></dd>
              </div>
            ))}
          </dl>
          {one(s, 'lot.all') && lotId ? (
            <a href={`#${lotId}`} data-rail-link className="inline-flex min-h-11 items-center gap-1 text-[14px]/[20px] font-semibold text-report-ink no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">
              <T p={one(s, 'lot.all')} />
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={RAIL_CHEVRON_PATH} /></svg>
            </a>
          ) : null}
        </section>
      ) : null}
    </aside>
  );
};

const H2 = ({ p, id }: { p: Part; id: string }): ReactElement => <T p={p} as="h2" id={id} className="mb-[10px] mt-0 text-[20px]/[26px] font-bold" />;

// MF-91 (SRCH.FOOTER, task-332; operator "this is a shared component", MORNING-DECISIONS.md:1066): the web report footer is the ONE shared footer tree
// (../surfaces/web/footerNode.ts) drawn with plain tags (the report renders without a Mantine provider). G2 sources (pending until GAP.4 task-127 binds its
// value INSIDE this footer) and G3 the by-laws change line are the page parts' own texts; the three links (G5) and the copyright (G4) are the shared
// strings the caller supplies. The mobile binding keeps its own footer (mobile/src/components/surfaces/ReportBinding.tsx): its G4 part is unchanged.
const REPORT_FOOTER_LAYOUT: FooterLayout = {
  footer: 'grid gap-2 border-t border-report-line pt-4 text-[14px]/[20px] text-report-soft', links: 'flex flex-wrap gap-x-4 gap-y-1',
  link: 'inline-flex min-h-11 min-w-11 items-center justify-center text-report-soft underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber', line: '', legal: '', copyright: '',
};
const renderFooter = (n: FooterNode, text: (key: string) => string): ReactElement => {
  const kids = n.children.map((c) => ('content' in c ? text(c.content) : renderFooter(c, text)));
  const p = n.props;
  const key = String(p.key);
  const cls = String(p.className);
  switch (n.component) {
    case 'Stack': return <footer key={key} data-section="footer" className={cls}>{kids}</footer>;
    case 'Group': return <div key={key} className={cls}>{kids}</div>;
    case 'Text': return <span key={key} data-pending={p.pending === true ? 'true' : undefined} className={p.pending === true ? `${cls} ${PENDING}` : cls}>{kids}</span>;
    case 'Button': return <Link key={key} href={String(p.href)} className={cls}>{kids}</Link>;
    default: throw new Error(`ReportPage footer: unmapped component "${n.component}"`);
  }
};
// task-132 (MF-119 C3; RR-1001 item 6, RR-1016, RR-1018; c5:1598-1604): the footer repeats the legal sentence (G1) and draws the Sources line (G2), both page
// parts, before the copyright.
const ReportFooter = ({ s, footer }: { s: PageSection; footer: FooterText }): ReactElement => {
  const [g2, g3, g1, src] = [one(s, 'sources'), one(s, 'change'), one(s, 'legal'), one(s, 'sources.text')];
  const section: FooterSection = {
    id: s.id,
    parts: [
      ...(g2 ? [{ role: 'line', content: 'sources', pending: pending(g2) }] : []),
      ...(g3 ? [{ role: 'line', content: 'change', pending: pending(g3) }] : []),
      { role: 'link', content: 'footer.terms', href: '/terms' }, { role: 'link', content: 'footer.privacy', href: '/privacy' }, { role: 'link', content: 'footer.help', href: '/help' },
      ...(g1 ? [{ role: 'legal', content: 'legal', pending: pending(g1) }] : []),
      ...(src ? [{ role: 'line', content: 'sourcesText', pending: pending(src) }] : []),
      { role: 'copyright', content: 'footer.copyright' },
    ],
  };
  const texts: Record<string, string> = { ...footer, sources: g2?.text ?? '', change: g3?.text ?? '', legal: g1?.text ?? '', sourcesText: src?.text ?? '' };
  return renderFooter(footerNode(section, REPORT_FOOTER_LAYOUT, 'report'), (k) => (Object.hasOwn(texts, k) ? (texts[k] as string) : (() => { throw new Error(`ReportPage footer: unknown text key "${k}"`); })()));
};

const Section = ({ s, open, images, now, sheet, footer, heart, concepts, sides }: { s: PageSection; open: boolean; images: PageView['images']; now: number; sheet: boolean; footer: FooterText; heart?: ReportHeart | undefined; concepts?: PageView['concepts']; sides?: PageView['sides'] }): ReactElement | null => {
  switch (s.kind) {
    case 'title':
      // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 6; B5:257): the title tracks -0.035em from 768 px.
      // task-525 C5 part 3 (dated 2026-12-11; ruling 6's related finding, B5:369 .rc-cover .bpr-cover): inside the cover card the size is the cover's clamp on the
      // card's own width, the line 34 and 46 from 768 px (prior: text-[28px]/[34px] md:text-[40px]/[46px]).
      // task-132 (MF-119 C3; RR-1018, its 2026-12-09 note: "Report" in the title in amber): the h1 holds the lead part and the accent part, the accent in the
      // existing amber ink.
      return <header data-section="title"><h1 className="m-0 text-[length:clamp(28px,7.6cqi,48px)] leading-[34px] font-bold tracking-[-0.02em] md:leading-[46px] md:tracking-[-0.035em]"><T p={one(s, 'title')} /><T p={one(s, 'title.accent')} className="text-report-amber-ink" /></h1></header>;
    case 'address':
      // task-525 C5 part 3 (dated 2026-12-11; grounder Sonnet-C5-G525 ruling 3): the cover card's gap spaces the address (prior: className="-mt-4").
      return <div data-section="address"><div className="text-[18px]/[24px] font-semibold md:text-[18px]/[26px]"><Line ps={all(s, 'address')} /></div></div>;
    case 'summary':
      // MF-83 (FE-41): options at a glance. Every text is a built part (a reference to the option's own part); an item is a route link to its option (FE-36).
      // task-521 (MF-126): the box parts (list.heading, lot.*, close) are drawn by the Rail, not here.
      return (
        <nav data-section="summary" aria-labelledby="report-sum-t" className="grid gap-2">
          <T p={one(s, 'heading')} as="h2" id="report-sum-t" className="m-0 text-[17px]/[24px] font-semibold" />
          {/* task-485 (MF-130; RR-0989, B5 .rc-gl): three columns of items, each led by its tile. */}
          <ol className="m-0 grid list-none grid-cols-3 gap-x-2 gap-y-3 p-0 md:gap-x-4 md:gap-y-6">
            {itemIds(s).map((o) => <li key={o} className="grid"><SummaryItem s={s} o={o} image={images?.[o]} now={now} /></li>)}
          </ol>
        </nav>
      );
    case 'option':
      // task-485 (MF-130): the images record is keyed by option id (the server resolves each option to its picture place before it signs).
      return <Option s={s} open={open} image={images?.[s.id]} now={now} sheet={sheet} heart={heart} concepts={concepts?.[s.id]} side={sides?.[s.id]} />;
    case 'lot_size':
      return (
        <section data-section="lot_size" aria-labelledby="report-ls-t" className="grid gap-[10px] rounded-[14px] bg-report-card px-6 py-4 shadow-report-card md:p-8">
          <T p={one(s, 'title')} as="h2" id="report-ls-t" className="m-0 text-[17px]/[24px] font-semibold" />
          <T p={one(s, 'body')} as="p" className="m-0 text-[14px]/[20px] text-report-muted" />
          <button type="button" data-toggle="sheet" aria-haspopup="dialog" aria-controls="report-sheet" className="min-h-12 rounded-xl border-0 bg-report-amber text-[16px]/[24px] font-bold text-report-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber">
            {one(s, 'button')?.text}
          </button>
        </section>
      );
    case 'lot_size_entered':
      // MF-19 (D-5): the after-entry line, one neutral line for every viewer, in place of the box; every text is the server's or content.
      return (
        <section data-section="lot_size_entered" aria-labelledby="report-lse" className="rounded-[14px] border border-report-line px-6 py-4">
          <p id="report-lse" className="m-0 text-[14px]/[20px] text-report-muted">
            <T p={one(s, 'label')} />{' '}<T p={one(s, 'value')} className="font-semibold text-report-ink tabular-nums" />{' '}<T p={one(s, 'source')} />{' '}<T p={one(s, 'date')} /><T p={one(s, 'end')} />
            {one(s, 'recalc') ? <>{' '}<T p={one(s, 'recalc')} /></> : null}
          </p>
        </section>
      );
    case 'ad':
      return s.ad ? (
        <aside data-section="ad" aria-label={s.ad.disclosure} data-slot={s.ad.slot} data-ad-field={s.ad.field} className="grid gap-1 rounded-[14px] border border-dashed border-report-line px-6 py-4">
          <span className="text-[12px]/[16px] font-semibold uppercase tracking-[.08em] text-report-soft">{s.ad.disclosure}</span>
          <div className="text-[16px]/[24px] font-semibold">{s.ad.value}</div>
        </aside>
      ) : null;
    case 'coming_soon':
      return (
        <section data-section="coming_soon" aria-labelledby="report-soon">
          <H2 p={one(s, 'heading')} id="report-soon" />
          <ul className="m-0 grid list-none gap-2 p-0 text-report-muted">{all(s, 'items').map((p) => <T key={p.brief} p={p} as="li" />)}</ul>
        </section>
      );
    case 'lot_facts': {
      const ls = all(s, 'row.label');
      const vs = all(s, 'row.value');
      // task-518 (MF-121; RR-0867 item 1): the source words of a row (F2.1 City lot record, the approved report's .src line) sit on their own line under
      // the row's value, joined by brief only (F2.1 is a sub-id of F2).
      const ss = all(s, 'row.source');
      return (
        <section data-section="lot_facts" id={s.id} aria-labelledby="report-lot">
          <H2 p={one(s, 'heading')} id="report-lot" />
          <div className="rounded-[14px] bg-report-card px-6 py-1 shadow-report-card">
            {ls.map((l) => (
              <div key={l.brief} className="flex justify-between gap-3 border-t border-report-line py-3 first:border-t-0">
                <T p={l} className="text-report-muted" />
                <span className="text-right font-semibold"><Line ps={vs.filter(ofRow(l))} />{ss.filter(ofRow(l)).map((p) => <T key={p.brief} p={p} className="block text-[13px]/[18px] font-normal text-report-soft" />)}</span>
              </div>
            ))}
          </div>
        </section>
      );
    }
    case 'legal':
      return <div data-section="legal"><T p={one(s, 'line')} as="p" className="m-0 text-[14px]/[20px] text-report-muted" /></div>;
    case 'footer':
      return (
        <ReportFooter s={s} footer={footer} />
      );
    case 'sheet':
      return (
        <dialog data-section="sheet" id="report-sheet" aria-labelledby="report-sheet-t" className="mx-auto mb-0 mt-auto max-h-[100dvh] overflow-y-auto w-full max-w-[430px] rounded-t-[20px] border border-b-0 border-report-outer-border bg-report-inner p-0 text-report-ink shadow-report-deep backdrop:bg-report-scrim">
          <form method="dialog" className="m-0 grid gap-3 px-4 pb-6 pt-3">
            <div aria-hidden="true" className="h-1 w-10 justify-self-center rounded-sm bg-report-button-border" />
            <T p={one(s, 'title')} as="h2" id="report-sheet-t" className="mb-0 mt-1 text-[18px]/[24px] font-bold" />
            <T p={one(s, 'body')} as="p" className="m-0 text-[14px]/[20px] text-report-dim" />
            <div className="flex justify-between gap-3 rounded-xl border border-report-tile-border bg-report-tile px-[14px] py-3 text-[14px]/[20px]">
              <T p={one(s, 'record.label')} className="text-report-quiet" />
              <T p={one(s, 'record.value')} className="font-semibold tabular-nums" />
            </div>
            {/* MF-19 plan v3 (operator 2026-11-15, amendment "b"): the lot width (frontage) and depth, one ft / m switch; the 1st label and placeholder are the width's, the 2nd the depth's. */}
            {['width', 'depth'].map((side, i) => (
              <div key={side} className="grid gap-1">
                <label id={`report-sheet-lbl-${side}`} htmlFor={`report-sheet-in-${side}`} className="text-[14px]/[20px] font-semibold">{all(s, 'input.label')[i]?.text}</label>
                <input id={`report-sheet-in-${side}`} readOnly inputMode="decimal" autoComplete="off" placeholder={all(s, 'input.placeholder')[i]?.text} data-part="input.placeholder" aria-describedby="report-sheet-err" className="min-h-12 min-w-0 flex-1 rounded-xl border border-report-field bg-report-tile px-[14px] text-[18px]/[24px] font-semibold text-report-ink tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-report-amber" />
              </div>
            ))}
            {/* MF-19 A12 (WCAG 1.4.11, 4.1.2): a native radio pair (one tab stop, arrow keys, checked state from the browser); the selected segment draws a report-ink border. */}
            <div role="radiogroup" aria-labelledby="report-sheet-lbl-width report-sheet-lbl-depth" className="flex justify-self-start overflow-hidden rounded-xl border border-report-field">
              <label className="cursor-pointer">
                <input type="radio" name="report-sheet-unit" value="ft" defaultChecked className="peer sr-only" />
                <span className="flex min-h-12 min-w-14 items-center justify-center rounded-xl border border-transparent px-2 text-[14px]/[20px] font-semibold text-report-dim peer-checked:border-report-ink peer-checked:bg-report-button peer-checked:text-report-ink peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-report-amber">{one(s, 'unit.ft')?.text}</span>
              </label>
              <label className="cursor-pointer">
                <input type="radio" name="report-sheet-unit" value="m" className="peer sr-only" />
                <span className="flex min-h-12 min-w-14 items-center justify-center rounded-xl border border-transparent px-2 text-[14px]/[20px] font-semibold text-report-dim peer-checked:border-report-ink peer-checked:bg-report-button peer-checked:text-report-ink peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-report-amber">{one(s, 'unit.m')?.text}</span>
              </label>
            </div>
            {/* A12 (WCAG 3.3.1, 4.1.3): the refusal text the server sends is announced when it appears. */}
            <div id="report-sheet-err" role="alert" hidden><T p={one(s, 'error')} as="p" className="m-0 text-[13px]/[18px] text-report-refused" /></div>
            {/* plan v3 (Spec 128 section 4 dated note 2026-11-15): the closed role link is a text part; no href, no action until the sheet mounts the form (MF-44, MF-48). */}
            <button type="button" disabled data-part="link" className="min-h-11 justify-self-start rounded-xl border-0 bg-transparent px-0 text-left text-[14px]/[20px] font-semibold text-report-dim underline">{one(s, 'link')?.text}</button>
            <T p={one(s, 'note')} as="p" className="m-0 text-[13px]/[20px] text-report-quiet" />
            <button type="submit" disabled className="min-h-12 rounded-xl border-0 bg-report-amber text-[16px]/[24px] font-bold text-report-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-ink">{one(s, 'submit')?.text}</button>
            <button type="button" data-toggle="sheet-close" className="min-h-11 rounded-xl border-0 bg-transparent text-[15px]/[20px] font-semibold text-report-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-ink">{one(s, 'cancel')?.text}</button>
          </form>
        </dialog>
      );
    default:
      return null;
  }
};

// task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 3, Sonnet-Cover-G525 ruling A; B5:366, :388 .rc-cover): the title, address and summary
// sections sit in one cover card, a plain wrapper with no data-section (the landing hides it in its reveal state, landing-sample.css).
const COVER_KINDS: ReadonlySet<string> = new Set(['title', 'address', 'summary']);

export function ReportPage({ view, footer, heart }: { view: PageView; footer: FooterText; heart?: ReportHeart | undefined }): ReactElement {
  pickFooterText(footer); // a missing footer string throws, never a blank (FE-18)
  const open = view.layout.details === 'expanded';
  const sheet = view.layout.details_view === 'sheet' && !open; // MF-83 (FE-43): the layout row decides; an expanded row prints every panel open
  // task-521 (MF-126): with a summary that holds the box heading, from 1100 px the root grid gains the 320 px box column, 64 px from the 430 px report column
  // (v3 :270 column-gap var(--s8)); every added class carries the min-[68.75rem]: prefix, so below 1100 px the root class string is today's.
  const summary = view.sections.find((s) => s.kind === 'summary');
  const rail = summary && one(summary, 'list.heading') ? summary : undefined;
  // task-485 (MF-130; RR-0989, B5:255, :271): the column widens to 688 px from 768 px; from 1100 px the page is up to 1120 px, a minmax(0,1fr) column beside
  // the 320 px box, 64 px apart (prior: 814 px, a 430 px column).
  const wide = rail ? ' min-[68.75rem]:max-w-[1120px] min-[68.75rem]:grid-cols-[minmax(0,1fr)_320px] min-[68.75rem]:gap-x-16' : '';
  const now = Date.now(); // task-485: the one clock read, for the expiry compare of the picture links
  const cover = view.sections.filter((s) => COVER_KINDS.has(s.kind)); // task-525 C5 part 3: drawn together at the first cover section's place
  const section = (s: PageSection): ReactElement => <Section key={s.id} s={s} open={open} images={view.images} now={now} sheet={sheet} footer={footer} heart={heart} concepts={view.concepts} sides={view.sides} />;
  return (
    <ReportPageToggles>
      <div data-report-page data-target={view.target} data-details={view.layout.details} className={`mx-auto grid max-w-[430px] gap-6 bg-report-page px-4 pb-14 pt-4 font-sans text-[16px]/[24px] text-report-ink md:max-w-[688px]${wide}`}>
        {/* task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 2; B5:259 .col gap var(--s7) 48 at 768 px; prior gap-6 at every width). */}
        <div data-report-column className="grid min-w-0 gap-6 md:gap-12">
          {view.sections.map((s) => (!COVER_KINDS.has(s.kind) ? section(s)
            : s.id === cover[0]?.id ? <div key="report-cover" data-report-cover className="grid gap-2 rounded-[24px] bg-report-card px-[14px] pb-4 pt-6 shadow-report-card [container-type:inline-size] md:px-8 md:pb-6 md:pt-8">{cover.map(section)}</div> : null))}
        </div>
        {rail ? <Rail s={rail} lotId={view.sections.find((s) => s.kind === 'lot_facts')?.id} images={view.images} now={now} /> : null}
      </div>
    </ReportPageToggles>
  );
}
