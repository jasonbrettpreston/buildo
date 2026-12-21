// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-11-09, MF-14: one component, the layout table), 11a.10 (ad slots), 5.3 (client is glass),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 15 (same everywhere), Rule 17 (honest display), R-34 (an ad is never inside a card),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-24.
//
// MF-57 · McFrontend queue. The v21 report page component over the page view: the approved screen order, every part shown in its slot (pending
// text included), the details panels honour the layout row (collapsed: closed with a toggle; expanded: open), the ad sits between options and
// carries "Sponsored", the sheet is a dialog. The component source names no field and no target. Structure is asserted, not copy.
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import { buildPage, pageViewOf, type PageView, type ViewImage } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';
import { ReportPage } from '../../components/report/ReportPage';
import { pickFooterText } from '../../components/surfaces/web/footerNode';
import { SEARCH_CONTENT as FOOTER_SOURCE } from '../../lib/surfaces/maxbld-web';
import { PAGE_GOLDEN_DIR } from '../../../scripts/surfaces/report-page-capture';
import { TARGETS } from '../../../scripts/surfaces/report-checks.mjs';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const tree = (t: string): Json => JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, `v21.${t}.json`), 'utf8')).rendered_tree;
const view = (target: string): PageView => pageViewOf(tree(target), { target }, reportCtx) as PageView;
const mount = (target: string) => render(<ReportPage view={view(target)} footer={FOOTER} />);
// MF-83 (FE-43): the in-place (inline) disclosure is the admin/pdf path and any row naming details_view: inline; mounted here with the row overridden (data, not a target name).
const mountInline = (target: string) => render(<ReportPage view={{ ...view(target), layout: { ...(view(target).layout as Json), details_view: 'inline' } } as PageView} footer={FOOTER} />);
// MF-91: the web report footer takes its links and copyright from the shared footer (RR-0273); the caller supplies the four strings.
const FOOTER = pickFooterText(FOOTER_SOURCE);
const L = (reportCtx.layout as Json).targets as Json;
// The parts that are toggle labels only (See details, Hide details, How?): drawn on collapsed rows, not on expanded rows.
// task-132 (MF-119 C2, dated 2026-12-19): + unit.button (the Option 4 Suite Size See details, a toggle label too); prior list without it.
const TOGGLE_ROLES = ['size.button', 'cost.button', 'size.panel.hide', 'cost.panel.hide', 'bigger.how', 'unit.button'];
afterEach(cleanup);

describe('the v21 page, four layout rows', () => {
  for (const target of TARGETS as string[]) {
    it(`${target}: sections render in the page-table order, and every part text is on the page`, () => {
      const { container } = mount(target);
      const kinds = [...container.querySelectorAll('[data-section]')].map((e) => (e as HTMLElement).dataset.section);
      expect(kinds).toEqual((view(target).sections as Json[]).map((s) => s.kind));
      const text = [container.textContent ?? '', ...[...container.querySelectorAll('[placeholder]')].map((e) => e.getAttribute('placeholder'))].join('\n');
      for (const s of view(target).sections as Json[]) for (const p of s.parts as Json[]) {
        if (p.role === 'close') continue; // task-521 (MF-126, dated 2026-12-08): Close is the phone options sheet's; the web has no options sheet
        if (p.role === 'copyright') continue; // MF-91 (RR-0273): the web copyright is the shared footer's "© MaxBLD", not the G4 pending part (the mobile binding keeps it)
        if (p.role === 'size.count' && p.kind === 'pending') continue; // the notes chip is left out while its count is pending (plan fold F2; listed)
        // task-522 (MF-127 commit 2, dated 2026-12-07): the chip is a filled content part now; an expanded row draws no See details button, so no chip (PanelButton).
        if (L[target].details === 'expanded' && p.role === 'size.count') continue;
        if (L[target].details === 'expanded' && TOGGLE_ROLES.includes(p.role)) continue; // expanded rows draw every panel open, so no toggle labels
        expect(text.includes(p.text), `${s.id} ${p.role}`).toBe(true);
      }
    });
    it(`${target}: details panels follow the layout row (${L[target].details})`, () => {
      const { container } = mount(target);
      const panels = [...container.querySelectorAll('[data-panel]')] as HTMLElement[];
      expect(panels.length).toBe(8); // Options 1 to 4 (task-132 C2, dated 2026-12-19: Option 4 gains its two panels; prior pin 6); Options 5 to 8 draw the frame only
      const open = L[target].details === 'expanded';
      const sheet = L[target].details_view === 'sheet' && !open;
      for (const p of panels) expect(p.hidden).toBe(sheet ? false : !open); // a sheet panel is not hidden: its dialog is closed until its address is opened
      expect(container.querySelectorAll('button[data-toggle="panel"]').length > 0).toBe(!open && !sheet);
      // task-132 (MF-119 C1b, dated 2026-12-18): Option 3 gains How? (bigger.how, c5:1251-1252), so 8 -> 9; prior: How? for the two options that have it.
      // task-132 (MF-119 C2, dated 2026-12-19): Option 4 gains its size, cost and How? sheets, so 9 -> 12; prior pin 9.
      expect(container.querySelectorAll('dialog[data-detail]').length).toBe(sheet ? 12 : 0); // size, cost and How? for each of four options
    });
  }
  it('details_view inline: See details opens one panel per option at a time, Hide details closes it (the in-place path is unchanged)', () => {
    const { container } = mountInline('mobile');
    const opt = container.querySelector('[data-section="option"]') as HTMLElement;
    const [size, cost] = [...opt.querySelectorAll('button[data-toggle="panel"]')] as HTMLButtonElement[];
    fireEvent.click(size as HTMLButtonElement);
    const panels = [...opt.querySelectorAll('[data-panel]')] as HTMLElement[];
    expect(panels.map((p) => p.hidden)).toEqual([false, true]);
    fireEvent.click(cost as HTMLButtonElement);
    expect(panels.map((p) => p.hidden)).toEqual([true, false]);
    fireEvent.click(panels[1]?.querySelector('button[data-toggle="hide"]') as HTMLButtonElement);
    expect(panels.map((p) => p.hidden)).toEqual([true, true]);
  });
  it('task-489: About this lot draws the eight new rows in order after the laneway row, each one flex line (label, value), no new element kind', () => {
    const { container } = mount('web');
    const lot = container.querySelector('[data-section="lot_facts"]') as HTMLElement;
    const rows = [...lot.querySelectorAll(':scope > div > div')] as HTMLElement[];
    const labels = rows.map((r) => r.firstElementChild?.textContent);
    const page = reportCtx.content.page as Record<string, string>;
    const NEW = ['lot.through', 'lot.irregular', 'lot.sixplex', 'lot.holding', 'lot.exception', 'lot.ambiguous', 'lot.major_street', 'lot.neighbourhood'].map((k) => page[k]);
    expect(labels.slice(-9)).toEqual([page['lot.laneway'], ...NEW]);
    for (const r of rows.slice(-8)) {
      expect(r.className).toContain('flex');
      expect(r.children.length).toBe(2); // the existing lot row: label, value (no new element kind)
    }
  });
  it('the ad is a sibling between options, labelled Sponsored, never inside an option (R-34, R-17)', () => {
    const { container } = mount('web');
    const ad = container.querySelector('[data-section="ad"]') as HTMLElement;
    expect(ad.tagName).toBe('ASIDE');
    expect(ad.closest('[data-section="option"]')).toBeNull();
    expect(ad.textContent).toContain(String(reportCtx.content.sponsored_label));
  });
  it('the Add lot size sheet is a dialog with the record value; Recalculate stays inert (input is MF-19)', () => {
    const { container } = mount('mobile');
    const dlg = container.querySelector('dialog[data-section="sheet"]') as HTMLDialogElement;
    expect(dlg).not.toBeNull();
    expect(dlg.querySelector('button[type="submit"]')?.hasAttribute('disabled')).toBe(true);
  });
  it('a pending part shows the ruled text in its own slot, marked data-pending', () => {
    const { container } = mount('web');
    const pend = [...container.querySelectorAll('[data-pending="true"]')] as HTMLElement[];
    expect(pend.length).toBeGreaterThan(0);
    // task-552 (MF-139; RR-1198): available and estimated both read Not yet evaluated; prior list ['not yet estimated', 'not yet classified', 'Not yet available']
    // (task-484: + Not yet available).
    for (const e of pend) expect(['Not yet evaluated', 'not yet classified']).toContain(e.textContent);
  });
  it('the component source holds no field name, no target literal and no hex colour (named theme colours only)', () => {
    const dir = path.join(process.cwd(), 'src/components/report');
    const src = ['ReportPage.tsx', 'ReportPageToggles.tsx'].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
    const fields = (reportCtx.decl.sections as Json[]).flatMap((s) => (s.fields as Json[]).map((f) => String(f.name))).filter((n) => n.length > 4);
    for (const f of fields) expect(src.includes(`'${f}'`) || src.includes(`"${f}"`), f).toBe(false);
    for (const t of TARGETS as string[]) expect(src.includes(`'${t}'`), t).toBe(false);
    expect(/#[0-9a-fA-F]{6}\b/.test(src)).toBe(false);
  });
});

// MF-57 and MF-38 follow-ups (operator 2026-11-11, verbatim "y to all as built"; record ~/Buildo-scratch/mcfrontend/MF-57/decisions.md bottom).
const lum = (hex: string): number => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (c[0] as number) + 0.7152 * (c[1] as number) + 0.0722 * (c[2] as number);
};
const token = (name: string): string => {
  const m = new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6});`).exec(fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8'));
  if (!m) throw new Error(`token ${name} missing`);
  return m[1] as string;
};
const ratio = (a: string, b: string): number => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };
// task-485: the B5 caption, the page text the server puts on every option picture (pictures.ts PictureOpts.caption).
const PICTURE_CAPTION = String((reportCtx.content.page as Record<string, string>)['picture.caption']);
const IMAGE: ViewImage = { field: 'card_image', label: 'Illustration', asset_id: 'synthetic-asset-1', alt: 'Synthetic illustration of a pitched-roof house', caption: String(reportCtx.content.illustrations.caption_default), src: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22/%3E' };

describe('MF-83 (FE-43) See details as a sheet with its own address', () => {
  const hashTo = (h: string): void => { window.location.hash = h; act(() => { window.dispatchEvent(new HashChangeEvent('hashchange')); }); };
  const dlg = (c: HTMLElement, route: string): HTMLDialogElement => c.querySelector(`dialog[data-route="${route}"]`) as HTMLDialogElement;
  const isOpen = (d: HTMLDialogElement): boolean => d.open || d.hasAttribute('open');
  afterEach(() => { window.location.hash = ''; });
  it('web and mobile: the tile opener and How? are links to #<option>/<panel>; no toggle buttons; every sheet starts closed', () => {
    for (const t of ['web', 'mobile']) {
      const { container, unmount } = mount(t);
      const hrefs = [...container.querySelectorAll('a[data-detail="open"]')].map((a) => a.getAttribute('href'));
      // task-132 (MF-119 C1b, dated 2026-12-18): + '#o3/how' (Option 3 gains How?); prior pin without it.
      // task-132 (MF-119 C2, dated 2026-12-19): + Option 4's size, cost, Suite Size (the size sheet again) and How? links; prior pin without them.
      expect(hrefs, t).toEqual(['#o1/size', '#o1/cost', '#o1/how', '#o2/size', '#o2/cost', '#o2/how', '#o3/size', '#o3/cost', '#o3/how', '#o4/size', '#o4/cost', '#o4/size', '#o4/how']);
      expect(container.querySelector('button[data-toggle="panel"], button[data-toggle="how"]'), t).toBeNull();
      for (const d of container.querySelectorAll('dialog[data-detail]')) expect(isOpen(d as HTMLDialogElement)).toBe(false);
      unmount();
    }
  });
  it('the address opens exactly that sheet; Back (the hash leaves it) closes it; another address replaces it', () => {
    const { container } = mount('web');
    hashTo('#o1/size');
    expect(isOpen(dlg(container, '#o1/size'))).toBe(true);
    hashTo('#o1/cost');
    expect([isOpen(dlg(container, '#o1/size')), isOpen(dlg(container, '#o1/cost'))]).toEqual([false, true]);
    hashTo('#o1');
    expect(isOpen(dlg(container, '#o1/cost'))).toBe(false);
  });
  it('a deep link on load opens that sheet', () => {
    window.location.hash = '#o2/how';
    const { container } = mount('mobile');
    expect(isOpen(dlg(container, '#o2/how'))).toBe(true);
  });
  it('Escape (the dialog close event) puts the address back on the option and returns focus to the opener link', () => {
    const { container } = mount('web');
    hashTo('#o3/size');
    const d = dlg(container, '#o3/size');
    d.removeAttribute('open');
    act(() => { d.dispatchEvent(new Event('close')); });
    expect(window.location.hash).toBe('#o3');
    expect(document.activeElement).toBe(container.querySelector('a[data-detail="open"][href="#o3/size"]'));
  });
  it('the sheet shows the same panel parts as the inline panel, and a Back link to the option', () => {
    const { container } = mount('web');
    const d = dlg(container, '#o1/size');
    expect(d.querySelector('[data-part="size.panel.h"]')).not.toBeNull();
    expect(d.querySelector('a[data-detail="close"]')?.getAttribute('href')).toBe('#o1');
  });
  it('an unknown address opens nothing', () => {
    const { container } = mount('web');
    hashTo('#o9/size');
    for (const d of container.querySelectorAll('dialog[data-detail]')) expect(isOpen(d as HTMLDialogElement)).toBe(false);
  });
});

describe('MF-83 group 2 (FE-42) the lot view on the page', () => {
  const lotTree = (state: string, t: string): Json => JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, `${state}.${t}.json`), 'utf8')).rendered_tree;
  const mountState = (state: string, t: string) => render(<ReportPage view={pageViewOf(lotTree(state, t), { target: t }, reportCtx) as PageView} footer={FOOTER} />);
  it('data absent (v21): no lot view anywhere', () => {
    for (const t of TARGETS as string[]) { const { container, unmount } = mount(t); expect(container.querySelector('[data-lotview]'), t).toBeNull(); unmount(); }
  });
  it('drawn: the outline, the four edge lines in their classes and the envelope are drawn from the sent coordinates; label and caption shown', () => {
    for (const t of TARGETS as string[]) {
      const { container, unmount } = mountState('lot_view_drawn', t);
      const fig = container.querySelector('[data-lotview="drawn"]') as HTMLElement;
      expect(fig, t).not.toBeNull();
      expect(fig.querySelector('polygon[data-part="lotview.outline"]')?.getAttribute('points')).toBe('100,100 900,100 900,900 100,900');
      expect([...fig.querySelectorAll('line[data-edge]')].map((l) => l.getAttribute('data-edge'))).toEqual(['front', 'side', 'rear', 'side']);
      expect(fig.querySelector('polygon[data-part="lotview.envelope"]')).not.toBeNull();
      expect(fig.textContent).toContain('From above');
      expect(fig.textContent).toContain('Not from a survey. Illustrative.');
      unmount();
    }
  });
  it('each outline-only state: the outline and edges, no envelope, its own fallback line and the same caption', () => {
    for (const [st, text] of [['lot_view_shape', 'Irregular lot'], ['lot_view_edges', 'Lot edges unclear'], ['lot_view_unevaluated', 'Some setbacks not worked out yet']] as const) {
      const { container, unmount } = mountState(st, 'web');
      const fig = container.querySelector('[data-lotview]') as HTMLElement;
      expect(fig.querySelector('polygon[data-part="lotview.envelope"]'), st).toBeNull();
      expect(fig.textContent, st).toContain(text);
      expect(fig.textContent, st).toContain('Not from a survey. Illustrative.');
      unmount();
    }
  });
});

describe('MF-83 (FE-41) the summary on the page', () => {
  it('every target: items link to their option anchors, each text is the option\'s own part', () => {
    for (const t of TARGETS as string[]) {
      const { container, unmount } = mount(t);
      const links = [...container.querySelectorAll('[data-section="summary"] a[data-item]')] as HTMLAnchorElement[];
      // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin the eight hrefs '#o1' to '#o8'.
      expect(links.map((a) => a.getAttribute('href')), t).toEqual(['#o1', '#o2', '#o3', '#o4', '#o5', '#o6', '#o8']); // task-484: eight options (task-138: seven drawn on v21)
      for (const a of links) expect(container.querySelector(a.getAttribute('href') as string)?.getAttribute('data-section'), t).toBe('option');
      expect(container.querySelector('[data-section="summary"] h2')?.textContent, t).toBe('7 options'); // task-138 (MF-141 C2, dated 2026-12-20; row 41): seven drawn on v21, prior pin '8 options'; task-484
      unmount();
    }
  });
});

describe('the 2026-11-11 rulings on the v21 page', () => {
  for (const target of TARGETS as string[]) {
    it(`${target}: D-J the size number and its unit are two parts on one line, the unit in the smaller v21 unit style`, () => {
      const { container } = mount(target);
      const found = [...container.querySelectorAll('[data-part="size.unit"], [data-part="unit.unit"]')] as HTMLElement[];
      // task-484: + Option 4's size unit, which the synthetic v21 response does not send (the ruled dash); the four sent units keep the rule below
      expect(found.filter((u) => u.textContent === '—').length).toBe(1);
      const units = found.filter((u) => u.textContent !== '—');
      expect(units.length).toBe(5); // task-132 C2 (dated 2026-12-19): + the Option 4 Suite Size unit; prior pin 4
      for (const u of units) {
        expect(u.textContent).toBe('sq ft');
        expect(u.className).toContain('text-[13px]/[18px]');
        expect(u.className).toContain('text-report-dim');
        const line = u.parentElement as HTMLElement;
        const num = line.querySelector('[data-part$=".value"]') as HTMLElement;
        expect(num.textContent).toMatch(/^[0-9,]+$/);
        expect(line.textContent).toBe(`${num.textContent} sq ft`);
      }
    });
    it(`${target}: D-K the lot-size box and the sheet follow the layout row (${L[target].details})`, () => {
      const { container } = mount(target);
      const drawn = L[target].details === 'collapsed';
      expect(container.querySelector('[data-section="lot_size"]') !== null).toBe(drawn);
      expect(container.querySelector('dialog[data-section="sheet"]') !== null).toBe(drawn);
      expect(container.querySelector('button[data-toggle="sheet"]') !== null).toBe(drawn);
    });
    it(`${target}: MF-38 empty state, no signed URL yet: no figure, no caption, no "Illustration" chip`, () => {
      const { container } = mount(target);
      expect(container.querySelector('figure')).toBeNull();
      expect(container.querySelector('[data-part="picture.caption"]')).toBeNull();
      expect(container.textContent).not.toContain('Illustration');
    });
  }
  // task-485 (MF-130; plan section 4 "the MF-38 caption test re-pointed"): the images record is keyed by option id; the figure is the report page's own framed
  // picture (PictureImg), with the B5 caption chip from the image item; caption_default stays for the preview card and the print row (ReportView Picture).
  it('MF-38: an option image renders one framed figure inside that option picture box (keyed by option id), caption chip from the image item', () => {
    const v = view('web');
    const { container } = render(<ReportPage view={{ ...v, images: { o1: { ...IMAGE, caption: PICTURE_CAPTION } } }} footer={FOOTER} />);
    // the box figure; the glance and box tiles of o1 draw the same picture as tiles (task-485 describe below), so the count is taken in the picture boxes
    const figs = [...container.querySelectorAll('[data-picture] figure[data-block="image"]')] as HTMLElement[];
    expect(figs.length).toBe(1);
    const fig = figs[0] as HTMLElement;
    expect((fig.closest('[data-section="option"]') as HTMLElement).id).toBe('o1');
    expect(fig.closest('[data-picture]')).not.toBeNull();
    expect(fig.querySelector('img')?.getAttribute('alt')).toBe(IMAGE.alt);
    const cap = fig.querySelector('figcaption') as HTMLElement;
    expect(cap.textContent).toBe('Not from a survey. Illustrative.');
    expect(cap.className).toContain('text-report-soft');
    expect(cap.className).not.toMatch(/text-gray-/);
  });
  it('MF-38 caption contrast (MF-83 Daylight B values): report-soft on the report-outer frame meets WCAG 2.1 SC 1.4.3 (4.5:1), and on the white admin card too', () => {
    expect(token('report-soft').toLowerCase()).toBe('#655f55');
    expect(token('report-outer').toLowerCase()).toBe('#ffffff');
    expect(ratio(token('report-soft'), token('report-outer'))).toBeGreaterThanOrEqual(4.5);
    expect(ratio(token('report-soft'), '#ffffff')).toBeGreaterThanOrEqual(4.5); // the earlier dark-theme control (soft fails on white) no longer holds: light only
  });
});

// MF-106 (task-484 commit 5, plan fold 10; RR-0652, RR-0661 A1): the web heart, from an optional host prop (the FE-60 act shape: a form posting to the
// action the mount passes). No prop: nothing drawn (admin preview and landing unchanged). The name is the same page text as the phone.
describe('MF-106 the favourite heart on the web page', () => {
  const HEART_TEXT = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json'), 'utf8')) as Record<string, string>;
  const heart = (favourite: string | null, action: (f: FormData) => void = () => undefined) =>
    ({ favourite, action, mark: HEART_TEXT['heart.mark'] as string, marked: HEART_TEXT['heart.marked'] as string });
  it('no prop: no heart; with the prop: one button per option frame, in the frame head and not in the picture, the favourite pressed', () => {
    const plain = mount('web');
    expect(plain.container.querySelectorAll('[data-heart]').length).toBe(0);
    cleanup();
    const { container } = render(<ReportPage view={view('web')} footer={FOOTER} heart={heart('o3')} />);
    const opts = [...container.querySelectorAll('article[data-section="option"]')] as HTMLElement[];
    const btns = [...container.querySelectorAll('button[data-heart]')] as HTMLButtonElement[];
    expect(btns.map((b) => b.dataset.heart)).toEqual(opts.map((o) => o.id));
    for (const b of btns) {
      expect(b.closest('[data-picture]')).toBeNull();
      expect(b.getAttribute('aria-pressed')).toBe(b.dataset.heart === 'o3' ? 'true' : 'false');
      expect(b.className).toMatch(/min-h-11/);
      expect(b.className).not.toMatch(/text-(gray|red|pink)-/);
    }
    expect(btns.find((b) => b.dataset.heart === 'o3')?.getAttribute('aria-label')).toBe('Your favourite, Option 3');
    expect(btns.find((b) => b.dataset.heart === 'o1')?.getAttribute('aria-label')).toBe('Mark as favourite, Option 1');
  });
  it('a press posts the option id; on the favourite it posts an empty value (clear)', async () => {
    const sent: (string | null)[] = [];
    const { container } = render(<ReportPage view={view('web')} footer={FOOTER} heart={heart('o3', (f) => { sent.push(f.get('favourite') as string | null); })} />);
    const btn = (id: string) => container.querySelector(`button[data-heart="${id}"]`) as HTMLButtonElement;
    await act(async () => { fireEvent.click(btn('o1')); });
    await act(async () => { fireEvent.click(btn('o3')); });
    expect(sent).toEqual(['o1', '']);
  });
});

// task-497 (MF-113; RR-0652 (f) the faces are the fitted house; RR-0703 items 2 and 4: Option 1 reads Not yet available and the two blocks reuse the existing row
// form): the From above and From the side faces of Options 1 and 2, drawn with no drawing, on every target. F20: the 430 px page column is the layout contract, so
// a face carries no fixed or minimum width and no breakpoint class (mobile-first; engineering standards 375 px case, precedent search-web-binding.ui.test.tsx).
describe('task-497 the two faces (T7)', () => {
  // task-503 N4 (MF-113; RR-0794, RR-0797, draft v3 B-current.html:1105, :1176), dated 2026-12-06, prior pin: the side label 'Walls'.
  const ROWS: Record<string, string[]> = { above: ['Footprint', 'Depth', 'Width', 'Front', 'Sides', 'Rear'], side: ['Storeys', 'Storeys below the main walls', 'Height', 'Main wall height'] };
  const HEAD: Record<string, string> = { above: 'From above', side: 'From the side' };
  for (const target of TARGETS as string[]) {
    // task-503 T6 (MF-113; RR-0777 b), dated 2026-12-06, prior (b): every Option 1 value was pending. Option 1 now shows its values; Sides alone waits.
    it(`${target}: (a) both faces in Options 1 and 2, rows in the face order; (b) Options 1 and 2 show values, Sides the by-law side yard; (c) no drawing; (g) no fixed width`, () => {
      // task-552 (MF-139; RR-1198): the no-waiting-word pattern names Not yet evaluated (prior /^(Not yet available|—|-)?$/); planted twin: it matches each waiting form.
      const WAITING = /^(Not yet evaluated|—|-)?$/;
      for (const w of ['Not yet evaluated', '—', '']) expect(w).toMatch(WAITING);
      const { container } = mount(target);
      expect(container.querySelector('[data-lotview]')).toBeNull();
      for (const id of ['o1', 'o2']) {
        const faces = [...container.querySelectorAll(`#${id} [data-view]`)] as HTMLElement[];
        expect(faces.map((f) => f.dataset.view), `${target} ${id}`).toEqual(['above', 'side']);
        for (const f of faces) {
          const view = f.dataset.view as string;
          expect(f.firstElementChild?.textContent, `${target} ${id} ${view}`).toBe(HEAD[view]);
          expect([...f.querySelectorAll('dt')].map((d) => d.textContent), `${target} ${id} ${view}`).toEqual(ROWS[view]);
          const dds = [...f.querySelectorAll('dd')] as HTMLElement[];
          expect(dds).toHaveLength((ROWS[view] as string[]).length);
          dds.forEach((d, i) => {
            const sides = view === 'above' && i === 4;
            // task-520 (MF-125 C1, dated 2026-12-11): Sides is a value (bylaw_results, 3.0 ft (0.90 m) in the fixture); prior pin: Sides pending, Not yet available.
            expect(d.dataset.pending === 'true', `${target} ${id} ${view} ${i}`).toBe(false);
            if (sides) expect(d.textContent).toBe('3.0 ft (0.90 m)');
            else expect(d.textContent, `${target} ${id} ${view} ${i}`).not.toMatch(WAITING);
          });
          for (const el of [f, ...f.querySelectorAll('*')]) expect(String(el.getAttribute('class') ?? ''), `${target} ${id} ${view}`).not.toMatch(/(^|\s)(w-\[|min-w-|md:)/);
        }
      }
      for (const id of ['o1', 'o2']) {
        const above = [...container.querySelectorAll(`#${id} [data-view="above"] dd`)].map((d) => d.textContent);
        expect(above[4], id).toBe('3.0 ft (0.90 m)'); // task-520 (MF-125 C1, dated 2026-12-11): Sides binds bylaw_results; prior pin: Not yet available (RR-0661 A2)
      }
    });
  }
});

// task-506 (MF-110 stage 2; plan section 3 Layout, trap 12: no renderer change): the neighbours answer sits in the existing question box of every option
// and wraps inside it at 375 px. jsdom draws no layout, so the class case is asserted (the search-web-binding.ui.test.tsx (g) form): from the answer up to
// its question box, no element fixes a width, forbids wrapping or scrolls sideways, and the box itself is the one-column grid of the variances block.
describe('T8 task-506: the neighbours answer wraps inside the question box at 375 px', () => {
  const NO_WRAP = /^(min-|max-)?w-(\d|\[)|^whitespace-nowrap$|^truncate$|^overflow-x-|^text-nowrap$/;
  for (const target of TARGETS as string[]) {
    it(`${target}: on each option the answer (or the pending text) is inside its question box, and nothing on the way fixes a width or stops the wrap`, () => {
      const { container } = mount(target);
      for (const s of view(target).sections as Json[]) {
        if (s.kind !== 'option') continue;
        const ans = (s.parts as Json[]).filter((p) => p.role === 'nbr.answer');
        expect(ans, `${s.id}`).toHaveLength(1);
        const card = container.querySelector(`#${s.id}`) as HTMLElement;
        const box = [...card.querySelectorAll('section[aria-labelledby]')].find((b) => (b.textContent ?? '').includes('Did the neighbours build bigger?')) as HTMLElement | undefined;
        expect(box, `${target} ${s.id}`).toBeDefined();
        const el = [...(box as HTMLElement).querySelectorAll('div')].find((d) => d.textContent === ans[0]?.text) as HTMLElement | undefined;
        expect(el, `${target} ${s.id}`).toBeDefined();
        for (let n: HTMLElement | null = el as HTMLElement; n && n !== card; n = n.parentElement) {
          expect([s.id, String(n.className).split(' ').filter((c) => NO_WRAP.test(c))]).toEqual([s.id, []]);
        }
        expect(String((box as HTMLElement).className).split(' ')).toEqual(expect.arrayContaining(['grid', 'rounded-xl']));
      }
    });
  }
});

// task-518 (MF-121 commit 1b; RR-0866, RR-0867 item 1; plan section 3, integration#3, ms-1#3): "City lot record" (F2.1) is drawn in About this lot after the
// Lot size value on every target, and at 375 px it and the neighbourhood name wrap inside their row. jsdom draws no layout, so the class case is asserted
// (the T8 form above): from the F2.1 element and from the F16 value up to the lot section, no element fixes a width, forbids wrapping or scrolls sideways.
describe('T8 task-518: City lot record and the neighbourhood name in About this lot', () => {
  // Any fixed width class (w-*, min-w-*, max-w-*: w-fit, w-screen, min-w-max as well as numbers and brackets), unlike the T8 task-506 form above.
  const NO_WRAP = /^(min-|max-)?w-|^whitespace-nowrap$|^truncate$|^overflow-x-|^text-nowrap$/;
  for (const target of TARGETS as string[]) {
    it(`${target}: City lot record follows the Lot size value inside its row, and nothing from it or the neighbourhood value up to the section stops the wrap`, () => {
      const { container } = mount(target);
      const lotEl = container.querySelector('[data-section="lot_facts"]');
      expect(lotEl, `${target}: the lot_facts section`).not.toBeNull();
      const lot = lotEl as HTMLElement;
      const srcEl = lot.querySelector('[data-part="row.source"]');
      expect(srcEl, `${target}: the row.source part`).not.toBeNull();
      const src = srcEl as HTMLElement;
      expect(src.textContent).toBe('City lot record');
      const parts = (view(target).sections as Json[]).find((s) => s.kind === 'lot_facts')!.parts as Json[];
      const size = parts.find((p) => p.brief === 'F2' && p.role === 'row.value') as Json | undefined;
      const f16 = parts.find((p) => p.brief === 'F16' && p.role === 'row.value') as Json | undefined;
      expect(size, `${target}: the F2 value part`).toBeDefined();
      expect(f16, `${target}: the F16 value part`).toBeDefined();
      if (!size || !f16) return;
      expect(src.previousElementSibling?.textContent ?? src.parentElement?.previousElementSibling?.textContent).toBe(size.text);
      const value = [...lot.querySelectorAll('[data-part="row.value"]')].find((e) => e.textContent === f16.text) as HTMLElement;
      expect(value, target).toBeDefined();
      for (const el of [src, value]) {
        for (let n: HTMLElement | null = el; n && n !== lot; n = n.parentElement) {
          expect([target, String(n.className).split(' ').filter((c) => NO_WRAP.test(c))]).toEqual([target, []]);
        }
      }
    });
  }
});

// task-522 (MF-127 commit 1, dated 2026-12-07; RR-0867 item 3 and RR-0794 as a Reading of draft v3): the Options 1 and 2 size sheet on the web. The sub part
// B9.14.1 "(estimated)" is drawn under the Front yard value, in the same row (joined by brief only); the version line is the last text of the sheet before
// the hide button; a dash value draws no "(estimated)" (the flag yard_<o> false leaves the part out).
// task-132 (MF-119 C2, dated 2026-12-19; RR-0632, RR-0624; plan section 4): the Option 4 Suite Size box is the size box form with no picture, not wide, with its
// own 44 px See details that opens the size panel (#o4/size in sheet mode); two openers of one panel never close each other, and Hide returns focus to the
// opener that opened it; the Option 3 unit tile stays wide with no button.
describe('task-132 the Option 4 Suite Size box', () => {
  const roles = (el: Element): string[] => [...el.querySelectorAll('[data-part]')].map((e) => String((e as HTMLElement).dataset.part));
  for (const target of TARGETS as string[]) {
    it(`${target}: the suite box has the size box roles and no picture, is not wide; the o3 unit tile is wide with no button`, () => {
      const { container } = mount(target);
      const o4 = container.querySelector('#o4') ?? container.querySelector('[data-section="option"]:nth-of-type(4)');
      const box = (container.querySelectorAll('[data-tile="unit"]')[1] ?? null) as HTMLElement | null;
      expect(o4).not.toBeNull();
      expect(box).not.toBeNull();
      expect(box!.className).not.toContain('col-span-2');
      expect(box!.querySelector('img, svg, picture')).toBeNull();
      expect(roles(box!).filter((r) => r.startsWith('unit.'))).toEqual(['unit.badge', 'unit.label', 'unit.sub', 'unit.value', 'unit.unit', 'unit.m2']);
      const o3unit = container.querySelectorAll('[data-tile="unit"]')[0] as HTMLElement;
      expect(o3unit.className).toContain('col-span-2');
      expect(o3unit.querySelector('a[data-detail="open"], button[data-toggle="panel"]')).toBeNull();
      const open = L[target].details === 'expanded';
      const sheet = L[target].details_view === 'sheet' && !open;
      const see = box!.querySelector(sheet ? 'a[data-detail="open"]' : 'button[data-toggle="panel"]') as HTMLElement | null;
      if (open) { expect(see).toBeNull(); return; }
      expect(see).not.toBeNull();
      expect(see!.className.split(' ')).toContain('min-h-11');
      if (sheet) expect(see!.getAttribute('href')).toBe('#o4/size');
    });
  }
  it('inline: the unit See details opens the size panel, Hide closes it with focus back on the unit button, and the size See details opens it again', () => {
    const { container } = mountInline('mobile');
    const o4 = [...container.querySelectorAll('[data-section="option"]')][3] as HTMLElement;
    const openers = [...o4.querySelectorAll('button[data-toggle="panel"]')] as HTMLButtonElement[];
    const unit = openers.find((b) => b.closest('[data-tile="unit"]'))!;
    const size = openers.find((b) => b.closest('[data-tile="size"]'))!;
    expect(unit.getAttribute('aria-controls')).toBe(size.getAttribute('aria-controls'));
    const panel = container.ownerDocument.getElementById(String(size.getAttribute('aria-controls'))) as HTMLElement;
    fireEvent.click(unit);
    expect(panel.hidden).toBe(false);
    expect([unit.getAttribute('aria-expanded'), size.getAttribute('aria-expanded')]).toEqual(['true', 'true']);
    fireEvent.click(panel.querySelector('button[data-toggle="hide"]') as HTMLButtonElement);
    expect(panel.hidden).toBe(true);
    expect([unit.getAttribute('aria-expanded'), size.getAttribute('aria-expanded')]).toEqual(['false', 'false']);
    expect(container.ownerDocument.activeElement).toBe(unit);
    fireEvent.click(size);
    expect(panel.hidden).toBe(false);
    fireEvent.click(panel.querySelector('button[data-toggle="hide"]') as HTMLButtonElement);
    expect(container.ownerDocument.activeElement).toBe(size);
  });
  it('(estimated) sits on the Front yard row after the number, on Options 3 and 4', () => {
    const g = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'v21.web.json'), 'utf8')) as Json;
    const r = { ...g.response_fixture, flags: { ...g.response_fixture.flags, yard_o3: true, yard_o4: true } };
    const v = pageViewOf(buildPage(r, reportCtx), { target: 'web' }, reportCtx) as PageView;
    const { container } = render(<ReportPage view={{ ...v, layout: { ...(v.layout as Json), details_view: 'inline' } } as PageView} footer={FOOTER} />);
    const opts = [...container.querySelectorAll('[data-section="option"]')] as HTMLElement[];
    for (const i of [2, 3]) {
      const row = ([...opts[i]!.querySelectorAll('[data-panel] dl > div')] as HTMLElement[]).find((d) => d.querySelector('dt')?.textContent === 'Front yard')!;
      expect([...row.querySelectorAll('dd [data-part]')].map((e) => [(e as HTMLElement).dataset.part, e.textContent])).toEqual([['size.row.value', expect.any(String)], ['size.row.sub', '(estimated)']]);
    }
  });
});

describe('task-522 the Options 1 and 2 size sheet rows', () => {
  for (const target of TARGETS as string[]) {
    it(`${target}: Front yard shows the value then (estimated) in one row, and the version line is the sheet's last text`, () => {
      const { container } = mount(target);
      const rows = ([...container.querySelectorAll('[data-panel] dl > div')] as HTMLElement[]).filter((d) => d.querySelector('dt')?.textContent === 'Front yard');
      expect(rows.length).toBeGreaterThanOrEqual(2);
      for (const r of rows.slice(0, 2)) {
        const parts = [...r.querySelectorAll('dd [data-part]')].map((e) => [(e as HTMLElement).dataset.part, e.textContent]);
        expect(parts).toEqual([['size.row.value', expect.any(String)], ['size.row.sub', '(estimated)']]);
      }
      expect(container.textContent).not.toContain('Front setback');
      const vers = [...container.querySelectorAll('[data-part="size.panel.ver"]')].map((e) => e.textContent);
      expect(vers.slice(0, 2)).toEqual(['Calculated 11 Nov 2026 · by-law data version 4e7ea5d1', 'Calculated 11 Nov 2026 · by-law data version 4e7ea5d1']);
      for (const v of [...container.querySelectorAll('[data-part="size.panel.ver"]')].slice(0, 2)) {
        const next = v.nextElementSibling;
        expect(next === null || next.tagName === 'BUTTON').toBe(true);
      }
    });
  }
  it('375 px: the sub text is a block under the number (it wraps), and the version line is a plain paragraph that wraps', () => {
    const { container } = mount('mobile');
    const sub = container.querySelector('[data-part="size.row.sub"]') as HTMLElement;
    expect(sub.className).toContain('block');
    expect(sub.className).not.toContain('whitespace-nowrap');
    const ver = container.querySelector('[data-part="size.panel.ver"]') as HTMLElement;
    expect(ver.tagName).toBe('P');
    expect(ver.className).not.toContain('whitespace-nowrap');
  });
  it('a lot with no Front yard value and no version shows the dash alone: no (estimated), the dash on the version line', () => {
    const t = structuredClone(tree('web'));
    for (const s of t.sections as Json[]) {
      if (s.id !== 'o1' && s.id !== 'o2') continue;
      s.parts = (s.parts as Json[]).filter((p) => p.role !== 'size.row.sub');
      for (const p of s.parts as Json[]) if (p.key === `${s.id}.row.front` || p.key === `${s.id}.size.ver`) p.text = '—';
    }
    const { container } = render(<ReportPage view={pageViewOf(t, { target: 'web' }, reportCtx) as PageView} footer={FOOTER} />);
    expect(container.querySelector('[data-part="size.row.sub"]')).toBeNull();
    expect([...container.querySelectorAll('[data-part="size.panel.ver"]')].slice(0, 2).map((e) => e.textContent)).toEqual(['—', '—']);
  });
});

// task-522 (MF-127 commit 2, dated 2026-12-07; RR-0794 and RR-0867 item 3 as a Reading of draft v3 B-current.html:1810 and :1845): the notes are an ordered
// list (the browser numbers them) in the v3 order, and every target draws as many sheet rows plus notes as the count says.
describe('task-522 commit 2 the Options 1 and 2 notes list and count', () => {
  for (const target of TARGETS as string[]) {
    it(`${target}: the o1 and o2 notes are an ol with one li per note part, in table order; rows plus notes equal the count`, () => {
      const { container } = mount(target);
      for (const id of ['o1', 'o2']) {
        const s = (view(target).sections as Json[]).find((x) => x.id === id) as Json;
        const notes = (s.parts as Json[]).filter((p) => p.role === 'size.panel.notes').map((p) => p.text);
        const count = (s.parts as Json[]).find((p) => p.role === 'size.count')?.text;
        const panel = container.querySelector(`#${id}-size`) as HTMLElement;
        const ol = panel.querySelector('ol') as HTMLElement;
        expect([ol.className.includes('list-decimal'), [...ol.querySelectorAll('li')].map((e) => e.textContent)], `${target} ${id}`).toEqual([true, notes]);
        expect(String([...panel.querySelectorAll('dl > div'), ...ol.querySelectorAll('li')].length), `${target} ${id}`).toBe(count);
      }
    });
  }
  // round 1 fix (2026-12-08, output grounder deviation 11; prior title: RED (planted): with the pending skip removed, ...): it plants nothing, so it is
  // stated as a survive-the-fix lock (green both ways, Spec 08 11.3).
  // task-132 (MF-119 C1b, dated 2026-12-18): the Option 3 chip is the content part tile.size.count (fill details), as on Options 1 and 2, no longer a pending
  // part; prior lock: 'the pending Option 3 chip is a pending part and is not drawn' (chip.kind pending; no drawn chip).
  it('LOCK (green both): the Option 3 chip is the content chip of Options 1 and 2, never a pending part', () => {
    const o3 = (view('web').sections as Json[]).find((x) => x.id === 'o3') as Json;
    const o2 = (view('web').sections as Json[]).find((x) => x.id === 'o2') as Json;
    const chip = (o3.parts as Json[]).find((p) => p.role === 'size.count') as Json;
    const twin = (o2.parts as Json[]).find((p) => p.role === 'size.count') as Json;
    expect([chip.kind, chip.content]).toEqual([twin.kind, twin.content]);
    expect(chip.kind).not.toBe('pending');
  });
  it('a chip is drawn with its bare number on the collapsed web row; an option with no notes draws no list', () => {
    const { container } = mount('web');
    const chips = [...container.querySelectorAll('[data-part="size.count"]')].map((e) => e.textContent);
    // task-553 (MF-140 C2, dated 2026-12-20; the same cause as the plan 4.2 re-pins, missed by plan 4.4): prior pin ['21', '22']; Options 1 and 2 each gain the best-fit note on this view (sheet_o1, sheet_o2), so the chips read 22 and 23.
    expect(chips.slice(0, 2)).toEqual(['22', '23']);
    const t = structuredClone(tree('web'));
    for (const s of t.sections as Json[]) if (s.id === 'o1') s.parts = (s.parts as Json[]).filter((p) => p.role !== 'size.panel.notes' && p.role !== 'size.panel.notes_h');
    cleanup();
    const r = render(<ReportPage view={pageViewOf(t, { target: 'web' }, reportCtx) as PageView} footer={FOOTER} />);
    expect((r.container.querySelector('#o1-size') as HTMLElement).querySelector('ol')).toBeNull();
  });
});

// task-519 (MF-122 C2; RR-0794 draft v3, the operator 2026-11-10 "swieable sideways will work better"; plan section 3 Layout, trap 12): the neighbours project
// strip on the web, admin and pdf targets. jsdom draws no layout, so the 375 px, tablet and wide cases are the class case (the search-web-binding.ui.test.tsx (g)
// form): one sideways row with no wrapping and no breakpoint class, each card 80% of the row with v3's 280 px cap, the row scrolling inside the option card.
describe('T7 task-519: the neighbours project strip', () => {
  const STRIP = (c: HTMLElement, id: string): HTMLElement | null => c.querySelector(`#${id} [data-strip]`);
  for (const target of TARGETS as string[]) {
    it(`${target}: Options 1 to 4 draw the strip, every built strip part by data-part with its text; the region is named by nbr.region and focusable`, () => {
      const { container } = mount(target);
      for (const s of view(target).sections as Json[]) {
        if (s.kind !== 'option') continue;
        const strip = STRIP(container, s.id);
        const cards = (s.parts as Json[]).filter((p) => String(p.role).startsWith('nbr.card.') || p.role === 'nbr.region');
        if (!['o1', 'o2', 'o3', 'o4'].includes(s.id)) { expect([s.id, strip, cards.length]).toEqual([s.id, null, 0]); continue; }
        expect(strip, `${target} ${s.id}`).not.toBeNull();
        const card = container.querySelector(`#${s.id}`) as HTMLElement;
        for (const p of cards) expect([...card.querySelectorAll(`[data-part="${p.role}"]`)].some((e) => e.textContent === p.text), `${s.id} ${p.role} ${p.text}`).toBe(true);
        const region = (s.parts as Json[]).find((p) => p.role === 'nbr.region') as Json;
        expect([strip?.getAttribute('role'), strip?.getAttribute('tabindex')]).toEqual(['region', '0']);
        expect(container.querySelector(`#${strip?.getAttribute('aria-labelledby') ?? 'none'}`)?.textContent).toBe(region.text);
        expect(strip?.querySelectorAll('article[data-card]')).toHaveLength(new Set(cards.filter((p) => p.role !== 'nbr.region').map((p) => p.brief)).size);
      }
    });
  }
  it('one sideways row at every width: the row is flex-nowrap, items-start and scrolls sideways, with no breakpoint, wrap or stack class; a card is 80% wide with a 280 px cap and never shrinks', () => {
    const { container } = mount('web');
    const strip = STRIP(container, 'o1') as HTMLElement;
    const row = String(strip.className).split(' ');
    expect(row).toEqual(expect.arrayContaining(['flex', 'flex-nowrap', 'items-start', 'overflow-x-auto', 'snap-x']));
    expect(row.filter((c) => /^(sm|md|lg|xl|2xl):|^flex-wrap$|^flex-col$|^grid$/.test(c))).toEqual([]);
    for (const a of [...strip.querySelectorAll('article[data-card]')]) expect(String(a.className).split(' ')).toEqual(expect.arrayContaining(['w-[80%]', 'max-w-[280px]', 'shrink-0', 'snap-start']));
    const box = strip.closest('section[aria-labelledby]') as HTMLElement;
    expect(box.contains(strip)).toBe(true);
    expect(strip.closest('article[data-section="option"]')?.id).toBe('o1');
  });
  it('375 px stress: eight lines and a 3,000-character description still draw one row of one card; the description node holds the whole text, clamped by a class only', () => {
    const r = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'v21.web.json'), 'utf8')).response_fixture as Json;
    const desc = 'Construct a rear addition. '.repeat(112).trim();
    expect(desc.length).toBeGreaterThan(3000);
    const lines = Array.from({ length: 8 }, (_, i) => ({ label: `Height allowed`, from: `${i}.0 ft (0.0${i} m)`, to: `${i + 1}.0 ft (0.0${i + 1} m)` }));
    r.projects = { o1: { region: 'Most recent nearby projects, Option 1', cards: [{ address: '1 Long Ave', decision: 'nbr.decision.approved', desc, lines }] } };
    const v = pageViewOf(buildPage(r, reportCtx), { target: 'web' }, reportCtx) as PageView;
    const { container } = render(<ReportPage view={v} footer={FOOTER} />);
    const strip = STRIP(container, 'o1') as HTMLElement;
    expect(strip.querySelectorAll('article[data-card]')).toHaveLength(1);
    expect(strip.querySelectorAll('[data-card-line]')).toHaveLength(8);
    const d = strip.querySelector('[data-part="nbr.card.desc"]') as HTMLElement;
    expect(d.textContent).toBe(desc);
    expect(String(d.className).split(' ')).toContain('line-clamp-3');
    expect(d.getAttribute('aria-label')).toBeNull();
  });
  it('Swipe (touch) and Scroll (pointer) sit beside a chevron svg, all hidden from assistive tech; the arrow is hidden and its word is read', () => {
    const { container } = mount('web');
    const o1 = container.querySelector('#o1') as HTMLElement;
    const sw = o1.querySelector('[data-swipe]') as HTMLElement;
    expect(sw.getAttribute('aria-hidden')).toBe('true');
    expect([...sw.children].map((e) => e.getAttribute('data-part') ?? e.tagName.toLowerCase())).toEqual(['nbr.swipe', 'nbr.scroll', 'svg']);
    expect([sw.querySelector('[data-part="nbr.swipe"]')?.className, sw.querySelector('[data-part="nbr.scroll"]')?.className]).toEqual(['hidden pointer-coarse:inline', 'pointer-coarse:hidden']);
    expect([...o1.querySelectorAll('[data-part="nbr.card.row.arrow"]')].every((e) => e.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect([...o1.querySelectorAll('[data-part="nbr.card.row.arrow_sr"]')].every((e) => e.className === 'sr-only' && e.textContent === 'to')).toBe(true);
  });
  it('no link and no cost in the strip', () => {
    const { container } = mount('web');
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      const strip = STRIP(container, id) as HTMLElement;
      expect(strip.querySelectorAll('a, [href]')).toHaveLength(0);
      expect(strip.textContent ?? '').not.toMatch(/\$/);
    }
  });
  it('no strip without cards: a golden whose strip flags are false draws no strip, no Most recent and no Swipe', () => {
    const t = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'entry_off.web.json'), 'utf8')).rendered_tree as Json;
    const { container } = render(<ReportPage view={pageViewOf(t, { target: 'web' }, reportCtx) as PageView} footer={FOOTER} />);
    expect(container.querySelectorAll('[data-strip], [data-swipe], [data-part="nbr.recent"]')).toHaveLength(0);
  });
});

// task-521 (MF-126; RR-0867 item 3, RR-0794: draft v3 B-current.html:270-278 and :1585-1595): the This lot box. jsdom draws no layout, so the widths are the class
// case (the search-web-binding.ui.test.tsx (g) form): the box is hidden below 68.75rem (1100 px) and a sticky grid from it; below it every root class is today's.
describe('task-521 the This lot box (wide web)', () => {
  // task-485 (MF-130; RR-0989, B5:255): the column widens to 688 px from 768 px (md:); prior pin without md:max-w-[688px].
  const TODAY_ROOT = 'mx-auto grid max-w-[430px] gap-6 bg-report-page px-4 pb-14 pt-4 font-sans text-[16px]/[24px] text-report-ink md:max-w-[688px]';
  const WIDE = 'min-[68.75rem]:';
  const rootOf = (c: HTMLElement): HTMLElement => c.querySelector('[data-report-page]') as HTMLElement;
  const railOf = (c: HTMLElement): HTMLElement => c.querySelector('aside[data-rail]') as HTMLElement;
  it('the box (data-rail, no data-section) shows the heading, eight links #o1 to #o8 and the three lot rows whose value parts equal About this lot', () => {
    const { container } = mount('web');
    const rail = railOf(container);
    expect(rail.hasAttribute('data-section')).toBe(false);
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin '8 Possibilities' and the eight hrefs.
    expect(rail.querySelector('h2')?.textContent).toBe('7 Possibilities');
    expect([...rail.querySelectorAll('a[data-item]')].map((a) => a.getAttribute('href'))).toEqual(['#o1', '#o2', '#o3', '#o4', '#o5', '#o6', '#o8']);
    const lot = container.querySelector('[data-section="lot_facts"]') as HTMLElement;
    const rows = [...rail.querySelectorAll('dl > div')] as HTMLElement[];
    const lotRow = (label: string): string | undefined => ([...lot.querySelectorAll(':scope > div > div')] as HTMLElement[]).find((r) => r.firstElementChild?.textContent === label)?.lastElementChild?.firstChild?.textContent ?? undefined;
    expect(rows.map((r) => r.querySelector('dt')?.textContent)).toEqual(['Lot size', 'Frontage × depth', 'Zone']);
    for (const r of rows) {
      const label = r.querySelector('dt')?.textContent as string;
      const lotValues = ([...lot.querySelectorAll(':scope > div > div')] as HTMLElement[]).find((x) => x.firstElementChild?.textContent === label)?.querySelectorAll('[data-part="row.value"]') ?? [];
      expect(r.querySelector('dd')?.textContent, label).toBe([...lotValues].map((v) => v.textContent).join(''));
    }
    expect(lotRow('Lot size')).toBeDefined();
    expect(rail.textContent?.includes('City lot record')).toBe(false); // the City lot record line stays only in About this lot
  });
  it('the box rows have the same text and href as the summary items, row by row', () => {
    const { container } = mount('web');
    const sum = [...container.querySelectorAll('[data-section="summary"] a[data-item]')] as HTMLAnchorElement[];
    const box = [...railOf(container).querySelectorAll('a[data-item]')] as HTMLAnchorElement[];
    expect(box.map((a) => [a.getAttribute('href'), a.textContent])).toEqual(sum.map((a) => [a.getAttribute('href'), a.textContent]));
    expect(box).toHaveLength(7); // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin 8
  });
  it('All lot details points at #lot, the lot_facts section', () => {
    const { container } = mount('web');
    const link = railOf(container).querySelector('a[data-rail-link]') as HTMLAnchorElement;
    expect([link.textContent, link.getAttribute('href')]).toEqual(['All lot details', '#lot']);
    expect(container.querySelector('#lot')?.getAttribute('data-section')).toBe('lot_facts');
    expect(link.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });
  it('the class strings: the box is hidden and, from min-[68.75rem]:, a sticky grid 24 px from the top; the root gains the two columns there only', () => {
    const { container } = mount('web');
    const rail = railOf(container).className.split(' ');
    expect(rail[0]).toBe('hidden');
    for (const c of ['grid', 'sticky', 'top-6', 'self-start', 'max-h-[calc(100vh-48px)]', 'overflow-auto', 'p-6', 'shadow-report-card', 'bg-report-card']) expect(rail, c).toContain(WIDE + c);
    const root = rootOf(container).className.split(' ');
    // task-485 (MF-130; RR-0989, B5:271): from 1100 px the page is up to 1120 px, the column minmax(0,1fr) beside the 320 px box, 64 px apart; prior 814 px and a 430 px column.
    for (const c of ['max-w-[1120px]', 'grid-cols-[minmax(0,1fr)_320px]', 'gap-x-16']) expect(root, c).toContain(WIDE + c);
  });
  it('375 px and 900 px: the root class string, without the min-[68.75rem]: classes, is today\'s (with the 688 px column from 768 px); the box is hidden there and the column is unchanged', () => {
    const { container } = mount('web');
    const below = rootOf(container).className.split(' ').filter((c) => !c.startsWith(WIDE)).join(' ');
    expect(below).toBe(TODAY_ROOT); // 375 and 900 px are both below the one step (68.75rem), so they read the same classes
    expect(railOf(container).className.split(' ').filter((c) => !c.startsWith(WIDE))).toEqual(['hidden']);
    const col = container.querySelector('[data-report-column]') as HTMLElement;
    // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 2; B5:259 .col gap var(--s7) 48 at 768 px): + md:gap-12 (prior 'grid min-w-0 gap-6').
    expect(col.className).toBe('grid min-w-0 gap-6 md:gap-12');
    // task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-Cover-G525 ruling A, Sonnet-C5-G525 ruling 3; B5:366 .rc-cover): the title, address and summary
    // sections sit in one cover card, a plain wrapper with no data-section, so the column's own section children are the rest; prior pin: every section a
    // direct child (sections.length, old-red value).
    const cover = view('web').sections.filter((s) => ['title', 'address', 'summary'].includes(s.kind)).length;
    // The children are read by element.children: the test DOM's :scope > selector also matched the sections inside the wrapper (17, not 14, in the first green attempt).
    const sectionKids = (e: Element | null): string[] => [...(e?.children ?? [])].filter((k) => k.hasAttribute('data-section')).map((k) => String(k.getAttribute('data-section')));
    expect(sectionKids(col).length).toBe(view('web').sections.length - cover);
    expect(sectionKids([...col.children].find((k) => k.hasAttribute('data-report-cover')) ?? null)).toEqual(['title', 'address', 'summary']);
  });
  // task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 3; B5:366 and :388 .rc-cover): the cover card is white, radius 24, the card
  // shadow, padding 24/14/16 (32/32/24 from 768 px), gap 8, its own inline-size container (for the title clamp); the address drops its -mt-4 (the gap spaces it).
  it('the cover card: one wrapper around title, address and summary, with candidate 5 .rc-cover classes; the address has no negative margin', () => {
    const { container } = mount('web');
    const cv = container.querySelector('[data-report-column] > [data-report-cover]') as HTMLElement;
    expect(cv.hasAttribute('data-section')).toBe(false);
    expect(cv.className).toBe('grid gap-2 rounded-[24px] bg-report-card px-[14px] pb-4 pt-6 shadow-report-card [container-type:inline-size] md:px-8 md:pb-6 md:pt-8');
    expect(String((container.querySelector('[data-section="address"]') as HTMLElement).className)).not.toContain('-mt-4');
  });
  // task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-Cover-G525 rulings A and B): the landing sample hides the cover card in its reveal state by one
  // added rule on its own line; the existing line that hides the three sections is kept as it was (the landing pin reads it by exact text).
  it('the landing sample hides the cover card in its reveal state (one added rule, the section rule kept)', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8').split('\n');
    const at = css.indexOf('.landing-frame.lsa-rv .landing-sample [data-section="title"], .landing-frame.lsa-rv .landing-sample [data-section="address"], .landing-frame.lsa-rv .landing-sample [data-section="summary"] { display:none }');
    expect(at).toBeGreaterThan(-1);
    expect(css[at + 1]).toBe('.landing-frame.lsa-rv .landing-sample [data-report-cover] { display:none }');
  });
  it('every box link is min-h-11 (44 px)', () => {
    const { container } = mount('web');
    const links = [...railOf(container).querySelectorAll('a')] as HTMLAnchorElement[];
    expect(links.length).toBe(8); // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin 9 (eight items and All lot details)
    for (const a of links) expect(a.className.split(' '), a.textContent ?? '').toContain('min-h-11');
  });
  it('a summary with no list.heading draws no box, and the root keeps today\'s class string', () => {
    const v = view('web');
    const cut = { ...v, sections: v.sections.map((s) => (s.kind === 'summary' ? { ...s, parts: s.parts.filter((p) => p.role !== 'list.heading') } : s)) } as PageView;
    const { container } = render(<ReportPage view={cut} footer={FOOTER} />);
    expect(railOf(container)).toBeNull();
    expect(rootOf(container).className).toBe(TODAY_ROOT);
  });
  it('a lot value with nothing stored shows the dash in the box, as in About this lot, never a sample', () => {
    const v = view('web');
    const lot = v.sections.find((s) => s.kind === 'lot_facts') as Json;
    const zone = (lot.parts as Json[]).find((p) => p.role === 'row.value' && p.brief === 'F4');
    const dash = String((reportCtx.content as Json).states.null_value);
    const sum = v.sections.find((s) => s.kind === 'summary') as Json;
    expect((sum.parts as Json[]).find((p) => p.role === 'lot.value' && p.brief === 'F4')?.text).toBe(zone?.text);
    const { container } = mount('web');
    const zoneRow = ([...railOf(container).querySelectorAll('dl > div')] as HTMLElement[]).find((r) => r.querySelector('dt')?.textContent === 'Zone');
    expect(zoneRow?.querySelector('dd')?.textContent).toBe(zone?.text);
    expect(zone?.text).toBe(dash); // the web golden stores no zone
  });
});

// task-485 (MF-130; RR-0989 the most recent mock, candidate 5 "B5"; RR-0986 (3) the framing; RR-1018 item 3 the badge; departure ruling 6, AC #4): the six on the web.
// The picture box (B5:87-91, :261): 204 px, radius 18, on the stage gradient's three stops, from 768 px 320 px, radius 16; the phone-framed picture below 768 px and the
// desktop-framed one from 768 px, never the other in its place; the caption chip (B5:93); the title row above the box (B5:95-96); the 3-column glance with a 56 px tile
// (104 from 768 px; B5 .rc-gl, .rc-th) and the box rows with a 72 x 52 tile (B5 .jth). A failed load or an expired link removes that picture (fe.54).
describe('task-485 the main pictures on the web (MF-130)', () => {
  const NOW_PAST = '2000-01-01T00:00:00.000Z';
  const LATER = '2099-01-01T00:00:00.000Z';
  const PHONE = { field: 'o1', label: 'Option 1', asset_id: 'a-phone', alt: 'Option 1 drawn for a phone', caption: PICTURE_CAPTION, src: 'data:image/png;base64,cGhvbmU=', expires_at: LATER };
  const DESK = { asset_id: 'a-desk', alt: 'Option 1 drawn for a desktop', src: 'data:image/png;base64,ZGVzaw==', expires_at: LATER };
  const BOTH: ViewImage = { ...PHONE, desktop: DESK };
  const DESK_ONLY: ViewImage = { field: 'o1', label: 'Option 1', caption: PICTURE_CAPTION, expires_at: LATER, desktop: DESK };
  const withImages = (images: Record<string, ViewImage>, number = false): PageView => {
    const v = view('web');
    const sections = number ? v.sections.map((s) => (s.kind === 'option' ? { ...s, parts: [...s.parts, { role: 'number', brief: 'B0.N', kind: 'content' as const, text: s.id.slice(1) }] } : s)) : v.sections;
    return { ...v, sections, images } as PageView;
  };
  const box = (c: HTMLElement, o = 'o1'): HTMLElement => c.querySelector(`article#${o} [data-picture]`) as HTMLElement;
  const cls = (e: Element | null | undefined): string[] => (e?.getAttribute('class') ?? '').split(' ');
  /** Which frames a figure set shows below 768 px and from 768 px, read from the classes (md:hidden hides from 768 px; hidden md:block shows from 768 px only). */
  const shown = (figs: Element[]) => ({
    narrow: figs.filter((f) => !cls(f).includes('hidden')).map((f) => f.getAttribute('data-frame')),
    wide: figs.filter((f) => !cls(f).includes('md:hidden') && (!cls(f).includes('hidden') || cls(f).includes('md:block'))).map((f) => f.getAttribute('data-frame')),
  });
  const figsOf = (e: HTMLElement): Element[] => [...e.querySelectorAll('figure[data-frame]')];
  it('the picture box: 204 px, radius 18, the stage and its three stops; from 768 px 320 px, radius 16; no shade, no text over the picture', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    for (const o of ['o1', 'o2', 'o8']) {
      const c = cls(box(container, o));
      for (const k of ['relative', 'h-[204px]', 'overflow-hidden', 'rounded-[18px]', 'bg-report-stage', 'md:h-[320px]', 'md:rounded-[16px]']) expect([o, c.includes(k)], k).toEqual([o, true]);
      expect(c.some((x) => x.includes('--color-report-stage-hi') && x.includes('--color-report-stage-mid') && x.includes('--color-report-stage-lo')), o).toBe(true);
      expect(box(container, o).querySelector('h2'), o).toBeNull();
      expect(box(container, o).innerHTML, o).not.toContain('report-shade');
    }
  });
  it('below 768 px the phone-framed picture, from 768 px the desktop-framed one, each contained in the B5 insets with its own alt', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    const figs = figsOf(box(container));
    expect(shown(figs)).toEqual({ narrow: ['phone'], wide: ['desktop'] });
    const img = (f: string) => box(container).querySelector(`figure[data-frame="${f}"] img`) as HTMLImageElement;
    expect([img('phone').getAttribute('src'), img('phone').getAttribute('alt')]).toEqual([PHONE.src, PHONE.alt]);
    expect([img('desktop').getAttribute('src'), img('desktop').getAttribute('alt')]).toEqual([DESK.src, DESK.alt]);
    for (const k of ['object-contain', 'top-[6px]', 'left-[4px]', 'h-[calc(100%-24px)]', 'w-[calc(100%-8px)]', 'md:top-[12px]', 'md:left-[16px]', 'md:h-[calc(100%-36px)]', 'md:w-[calc(100%-32px)]']) expect(cls(img('desktop')), k).toContain(k);
  });
  it('departure ruling 6: a desktop-only option shows its picture from 768 px and nothing below; a phone-only option the reverse', () => {
    const d = render(<ReportPage view={withImages({ o1: DESK_ONLY })} footer={FOOTER} />);
    expect(shown(figsOf(box(d.container)))).toEqual({ narrow: [], wide: ['desktop'] });
    cleanup();
    const p = render(<ReportPage view={withImages({ o1: PHONE })} footer={FOOTER} />);
    expect(shown(figsOf(box(p.container)))).toEqual({ narrow: ['phone'], wide: [] });
  });
  it('RED (planted): a figure shown at every width (the other frame in its place) is caught by the frame check', () => {
    const div = document.createElement('div');
    div.innerHTML = '<figure data-frame="phone" class="absolute inset-0"></figure>';
    expect(shown(figsOf(div))).toEqual({ narrow: ['phone'], wide: ['phone'] });
  });
  it('the page text picture.caption is the B5 words "Not from a survey. Illustrative."', () => {
    expect(PICTURE_CAPTION).toBe('Not from a survey. Illustrative.');
  });
  it('the caption chip "Not from a survey. Illustrative." sits bottom right in each shown frame, only with a picture, and meets 4.5:1 on every stage stop', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    const caps = [...box(container).querySelectorAll('figcaption')];
    expect(caps.map((c) => c.textContent)).toEqual([PICTURE_CAPTION, PICTURE_CAPTION]);
    for (const k of ['absolute', 'bottom-2', 'right-3', 'text-[13px]/[18px]', 'text-report-soft']) expect(cls(caps[0]), k).toContain(k);
    expect(box(container, 'o2').querySelector('figcaption')).toBeNull();
    for (const stop of ['report-stage-hi', 'report-stage-mid', 'report-stage-lo', 'report-stage']) expect(ratio(token('report-soft'), token(stop)), stop).toBeGreaterThanOrEqual(4.5);
    expect([token('report-stage-hi'), token('report-stage-mid'), token('report-stage-lo')].map((x) => x.toLowerCase())).toEqual(['#fbf9f4', '#f2ede4', '#e6dfd2']);
  });
  it('an expired link draws that frame empty; the other frame stays', () => {
    const { container } = render(<ReportPage view={withImages({ o1: { ...PHONE, expires_at: NOW_PAST, desktop: DESK } })} footer={FOOTER} />);
    expect(shown(figsOf(box(container)))).toEqual({ narrow: [], wide: ['desktop'] });
  });
  it('a failed load removes that figure and its caption; the other options keep theirs', () => {
    const { container } = render(<ReportPage view={withImages({ o1: PHONE, o2: { ...PHONE, field: 'o2', label: 'Option 2' } })} footer={FOOTER} />);
    const img = box(container).querySelector('img');
    expect(img).not.toBeNull();
    fireEvent.error(img as HTMLImageElement);
    expect([box(container).querySelector('figure'), box(container).querySelector('figcaption')]).toEqual([null, null]);
    expect(box(container, 'o2').querySelector('figure img')).not.toBeNull();
  });
  it('the title row sits above the picture: the 28 px badge with the number, the label visually hidden, the title, the heart at its right', () => {
    const HT = { favourite: null, action: () => undefined, mark: 'Mark as favourite, {label}', marked: 'Your favourite, {label}' };
    const { container } = render(<ReportPage view={withImages({}, true)} footer={FOOTER} heart={HT} />);
    const art = container.querySelector('article#o3') as HTMLElement;
    const row = art.querySelector('[data-title-row]') as HTMLElement;
    expect(row).not.toBeNull();
    expect(row.compareDocumentPosition(box(container, 'o3')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const badge = row.querySelector('[data-part="number"]') as HTMLElement;
    expect(badge.textContent).toBe('3');
    for (const k of ['size-7', 'rounded-full', 'bg-report-amber-soft', 'text-report-amber-ink', 'text-[14px]/[18px]', 'font-bold']) expect(cls(badge), k).toContain(k);
    expect(cls(row.querySelector('[data-part="label"]'))).toContain('sr-only');
    expect(row.querySelector('h2')?.id).toBe('o3-t');
    expect(row.lastElementChild?.querySelector('button[data-heart="o3"]')).not.toBeNull();
    expect(cls(row)).toEqual(expect.arrayContaining(['flex', 'items-start', 'gap-3']));
  });
  it('with no number part the label stays visible and no badge is drawn', () => {
    const v = withImages({});
    const cut = { ...v, sections: v.sections.map((s) => ({ ...s, parts: s.parts.filter((p) => p.role !== 'number') })) } as PageView;
    const { container } = render(<ReportPage view={cut} footer={FOOTER} />);
    const row = container.querySelector('article#o1 [data-title-row]') as HTMLElement;
    expect(row).not.toBeNull();
    expect(row.querySelector('[data-part="number"]')).toBeNull();
    expect(cls(row.querySelector('[data-part="label"]'))).not.toContain('sr-only');
  });
  it('the options at a glance: three columns, a 56 px tile (104 from 768 px) leading every item; only a pictured option holds a picture, with no caption', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    const sum = container.querySelector('[data-section="summary"]') as HTMLElement;
    expect(cls(sum.querySelector('ol'))).toEqual(expect.arrayContaining(['grid', 'grid-cols-3']));
    const items = [...sum.querySelectorAll('a[data-item]')] as HTMLElement[];
    expect(items).toHaveLength(7); // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin 8
    for (const a of items) {
      const tile = a.firstElementChild as HTMLElement;
      expect([a.dataset.item, tile.hasAttribute('data-tile')]).toEqual([a.dataset.item, true]);
      for (const k of ['h-[56px]', 'md:h-[104px]', 'rounded-[10px]', 'overflow-hidden', 'bg-report-stage']) expect([a.dataset.item, cls(tile).includes(k)], k).toEqual([a.dataset.item, true]);
      expect(tile.querySelector('figcaption')).toBeNull();
      expect(tile.textContent).toBe('');
    }
    expect(items.filter((a) => a.querySelector('[data-tile] img')).map((a) => a.dataset.item)).toEqual(['o1']);
    expect(shown(figsOf(items[0]!.firstElementChild as HTMLElement))).toEqual({ narrow: ['phone'], wide: ['desktop'] });
  });
  it('the box rows (from 1100 px) carry a 72 x 52 tile at the left of every row', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    const rows = [...(container.querySelector('aside[data-rail]') as HTMLElement).querySelectorAll('a[data-item]')] as HTMLElement[];
    expect(rows).toHaveLength(7); // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 17 and 41; RR-1228): the v21 lot has no stored renovation row, so Options 1 to 6 and 8 draw (seven); thirteen draw in the renovation state (the task-138 describe); prior pin 8
    for (const a of rows) {
      expect(cls(a)).toContain('grid-cols-[72px_minmax(0,1fr)]');
      for (const k of ['h-[52px]', 'w-[72px]', 'rounded-[10px]', 'bg-report-stage']) expect(cls(a.firstElementChild), k).toContain(k);
    }
    expect(rows[0]!.querySelector('[data-tile] img')).not.toBeNull();
  });
  it('a failed glance or box tile picture is removed and its empty tile stays', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    const tile = container.querySelector('[data-section="summary"] a[data-item="o1"] [data-tile]') as HTMLElement;
    expect(tile).not.toBeNull();
    expect(tile.querySelector('img')).not.toBeNull();
    for (const img of [...tile.querySelectorAll('img')]) fireEvent.error(img);
    expect(tile.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-section="summary"] a[data-item="o1"] [data-tile]')).not.toBeNull();
  });
  it('375 px: one column, the 204 px box, the glance in three columns and no box rows (the box is hidden below 1100 px)', () => {
    const { container } = render(<ReportPage view={withImages({ o1: BOTH })} footer={FOOTER} />);
    expect(cls(container.querySelector('aside[data-rail]'))[0]).toBe('hidden');
    expect(cls(box(container))).toContain('h-[204px]');
    expect(cls(container.querySelector('[data-report-column]'))).toEqual(['grid', 'min-w-0', 'gap-6', 'md:gap-12']); // task-525 C5 part 2 (dated 2026-12-11): + md:gap-12, the 48 px column gap from 768 px
  });
});

// task-520 (MF-125 C2; RR-1070 draft v4 candidate 5 :1821, its CSS :120-132 and :437-440; Spec 90 section 9 and Engineering Standards 1.1, 44 px; FE-45): the
// By-laws that apply list on the web page and the admin preview (one renderer). jsdom draws no layout, so the class case is asserted (the 375 px form of the
// tests above): the chips are one sticky row that scrolls sideways, each chip at least 44 px high and never shrinking; a row has its clause under its label and
// its value to the right, with no breakpoint class (the same at every width). A tap selects one chip, shows only its group and changes no count.
describe('task-520 the By-laws that apply list (AC #6 and #7)', () => {
  it('the chip row and the row shape, at every width: sticky, overflow-x auto, 44 px chips that do not shrink; label with the clause under it, value right; no md: class', () => {
    const { container } = mount('web');
    for (const o of ['o1', 'o2']) {
      const list = container.querySelector(`#${o}-size-bylaws`) as HTMLElement;
      expect(list, o).not.toBeNull();
      const row = list.querySelector('[data-chips]') as HTMLElement;
      expect(row.className.split(' ')).toEqual(expect.arrayContaining(['sticky', 'flex', 'overflow-x-auto']));
      const chips = [...list.querySelectorAll('button[data-toggle="chip"]')];
      expect(chips.map((c) => c.getAttribute('data-cat'))).toEqual(['all', 'size', 'setbacks', 'coverage', 'units', 'overlays']);
      for (const c of chips) expect(c.className.split(' ')).toEqual(expect.arrayContaining(['min-h-[44px]', 'flex-none']));
      const li = list.querySelector('[data-bylaw-row]') as HTMLElement;
      expect(li.className.split(' ')).toEqual(expect.arrayContaining(['flex', 'items-start']));
      const [k, v] = [...li.children] as HTMLElement[];
      expect(k?.children[1]?.className).toContain('block');
      expect(v?.className.split(' ')).toEqual(expect.arrayContaining(['text-right', 'max-w-[55%]']));
      expect(list.outerHTML).not.toMatch(/\bmd:/);
    }
  });
  it('All is pressed on open; a tap on Setbacks presses it alone, shows only its group and changes no count; All shows every group again', () => {
    const { container } = mount('web');
    const list = container.querySelector('#o1-size-bylaws') as HTMLElement;
    const chip = (cat: string): HTMLButtonElement => list.querySelector(`button[data-cat="${cat}"]`) as HTMLButtonElement;
    const groups = (): Array<[string, boolean]> => [...list.querySelectorAll<HTMLElement>('div[data-cat]')].map((g) => [String(g.dataset.cat), g.hidden]);
    const counts = (): string => [...list.querySelectorAll('button[data-toggle="chip"]')].map((c) => c.textContent).join('|');
    expect(chip('all').getAttribute('aria-pressed')).toBe('true');
    const before = counts();
    fireEvent.click(chip('setbacks'));
    expect([chip('all').getAttribute('aria-pressed'), chip('setbacks').getAttribute('aria-pressed')]).toEqual(['false', 'true']);
    expect(groups()).toEqual([['size', true], ['setbacks', false], ['coverage', true], ['units', true], ['overlays', true]]);
    expect(counts()).toBe(before);
    fireEvent.click(chip('all'));
    expect(groups().every(([, h]) => !h)).toBe(true);
  });
});

// task-525 (MF-135; plan section 7 (7); RR-1011 item 2, RR-1012 item 2, RR-1079 item 2; B5:301-337, :464-466, :1092-1101 as a Reading): the concept gallery
// on the web. jsdom draws no layout, so the widths are read from the classes (375 px: no prefix; 768 px: md:; 1100 px: the Rail), and scrollIntoView and
// IntersectionObserver are stubbed per case. The view is the gallery page golden (built by buildPage) with the concepts its response carried.
describe('task-525 the concept gallery on the web (MF-135)', () => {
  const golden = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'gallery.web.json'), 'utf8'));
  const CONCEPTS = golden.response_fixture.concepts as NonNullable<PageView['concepts']>;
  const galView = (concepts: PageView['concepts'] | null = CONCEPTS): PageView => ({ ...(pageViewOf(golden.rendered_tree, { target: 'web' }, reportCtx) as PageView), ...(concepts ? { concepts } : {}) });
  const mountGal = (concepts: PageView['concepts'] | null = CONCEPTS) => render(<ReportPage view={galView(concepts)} footer={FOOTER} />);
  const gal = (c: HTMLElement, o = 'o1'): HTMLElement => c.querySelector(`[data-gallery="${o}"]`) as HTMLElement;
  const btn = (c: HTMLElement, k: string, o = 'o1'): HTMLButtonElement => gal(c, o).querySelector(`button[data-toggle="${k}"]`) as HTMLButtonElement;
  const cls = (e: Element | null | undefined): string[] => (e?.getAttribute('class') ?? '').split(' ');
  const count = (c: HTMLElement, o = 'o1'): string => (gal(c, o).querySelector('[data-gal-count]') as HTMLElement).textContent ?? '';
  const slide = (c: HTMLElement, b: string, o = 'o1'): HTMLElement => gal(c, o).querySelector(`[data-slide="${b}"]`) as HTMLElement;
  const noIO = (): void => { delete (window as unknown as Record<string, unknown>).IntersectionObserver; };
  afterEach(() => { noIO(); delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollIntoView; });

  it('at 375 px: the track reuses the strip snap row with the B5 slide width and peek, the arrows at 62%, the counter 1 / 4, the inset hidden, 44 px chips', () => {
    const { container } = mountGal();
    const track = gal(container).querySelector('[data-gal-track]') as HTMLElement;
    expect([track.getAttribute('role'), track.getAttribute('aria-roledescription'), track.getAttribute('tabindex')]).toEqual(['region', 'carousel', '0']);
    for (const k of ['flex', 'flex-nowrap', 'overflow-x-auto', 'snap-x', 'snap-mandatory', 'gap-2']) expect(cls(track), k).toContain(k);
    const slides = [...gal(container).querySelectorAll('[data-slide]')] as HTMLElement[];
    expect(slides.map((x) => x.dataset.slide)).toEqual(['GAL.1', 'GAL.2', 'GAL.3', 'GAL.4']);
    for (const x of slides) for (const k of ['w-[calc(100%-40px)]', 'flex-none', 'snap-start']) expect(cls(x), k).toContain(k);
    for (const k of ['gal-prev', 'gal-next']) for (const c of ['top-[62%]', 'size-11', 'rounded-full']) expect(cls(btn(container, k)), `${k} ${c}`).toContain(c);
    expect(count(container)).toBe('1 / 4');
    expect(gal(container).querySelector('[data-gal-count]')?.getAttribute('aria-live')).toBe('polite');
    expect([btn(container, 'gal-prev').disabled, btn(container, 'gal-next').disabled, btn(container, 'gal-dock').hidden, btn(container, 'gal-concepts').hidden]).toEqual([true, false, true, false]);
    expect(cls(btn(container, 'gal-dock'))).toEqual(expect.arrayContaining(['size-[68px]', 'rounded-[14px]', 'left-3', 'top-3']));
    for (const chip of [btn(container, 'gal-concepts'), gal(container).querySelector('a[data-part="bp.button"]') as HTMLElement]) expect(cls(chip)).toContain('min-h-11');
    expect(btn(container, 'gal-prev').getAttribute('aria-label')).toBe('Previous picture, Option 1');
  });
  it('at 768 px the arrows sit at md:top-1/2; at 1100 px the Rail is unchanged', () => {
    const { container } = mountGal();
    for (const k of ['gal-prev', 'gal-next']) expect(cls(btn(container, k))).toContain('md:top-1/2');
    const plain = render(<ReportPage view={view('web')} footer={FOOTER} />).container; expect(container.querySelector('aside[data-rail]')).not.toBeNull();
    expect(container.querySelector('aside[data-rail]')?.outerHTML).toBe(plain.querySelector('aside[data-rail]')?.outerHTML);
  });
  it('a click on Next scrolls slide 2 into view with behavior auto and applies its state', () => {
    const calls: Array<[string | undefined, unknown]> = [];
    (HTMLElement.prototype as unknown as { scrollIntoView: (o: unknown) => void }).scrollIntoView = function (this: HTMLElement, o: unknown) { calls.push([this.dataset.slide, o]); };
    const { container } = mountGal();
    fireEvent.click(btn(container, 'gal-next'));
    expect(calls).toEqual([['GAL.2', { behavior: 'auto', inline: 'start', block: 'nearest' }]]);
    expect(count(container)).toBe('2 / 4');
  });
  it('the observer marks slide 2 on: the counter reads 2 / 4, the inset shows and See concepts hides', () => {
    type Fire = (e: Array<{ isIntersecting: boolean; target: Element }>) => void;
    const fires: Fire[] = [];
    const seen: Array<unknown> = [];
    (window as unknown as Record<string, unknown>).IntersectionObserver = class { constructor(cb: Fire, opts: unknown) { fires.push(cb); seen.push(opts); } observe(): void {} disconnect(): void {} };
    const { container } = mountGal();
    expect((seen[0] as { threshold: number }).threshold).toBe(1);
    expect(fires.length).toBe(2); // one observer per gallery (o1 and o2), o1 first
    act(() => { fires[0]?.([{ isIntersecting: true, target: slide(container, 'GAL.2') }]); });
    expect(count(container)).toBe('2 / 4');
    expect([btn(container, 'gal-prev').disabled, btn(container, 'gal-dock').hidden, btn(container, 'gal-concepts').hidden]).toEqual([false, false, true]);
    expect(slide(container, 'GAL.2').hasAttribute('data-current')).toBe(true);
    expect(slide(container, 'GAL.1').hasAttribute('data-current')).toBe(false);
  });
  it('with no IntersectionObserver (375 and 768 px alike: the class set is one), Next shows slide 2 and enables Previous; the inset returns to slide 1; Next is disabled on the last', () => {
    noIO();
    const { container } = mountGal();
    fireEvent.click(btn(container, 'gal-next'));
    expect([count(container), btn(container, 'gal-prev').disabled]).toEqual(['2 / 4', false]);
    fireEvent.click(btn(container, 'gal-dock'));
    expect([count(container), btn(container, 'gal-prev').disabled, btn(container, 'gal-dock').hidden]).toEqual(['1 / 4', true, true]);
    fireEvent.click(btn(container, 'gal-concepts'));
    expect(count(container)).toBe('2 / 4');
    fireEvent.click(btn(container, 'gal-next'));
    fireEvent.click(btn(container, 'gal-next'));
    expect([count(container), btn(container, 'gal-next').disabled]).toEqual(['4 / 4', true]);
  });
  it('See blueprint is a link to #o1/blueprints-2 that opens that sheet; Back (Escape) returns focus to it', () => {
    const { container } = mountGal();
    const links = [...gal(container).querySelectorAll('a[data-part="bp.button"]')] as HTMLAnchorElement[];
    expect(links.map((a) => [a.getAttribute('href'), a.getAttribute('data-detail'), a.closest('[data-slide]')?.getAttribute('data-slide')])).toEqual([['#o1/blueprints-2', 'open', 'GAL.2'], ['#o1/blueprints-4', 'open', 'GAL.4']]);
    window.location.hash = '#o1/blueprints-2';
    act(() => { window.dispatchEvent(new HashChangeEvent('hashchange')); });
    const d = container.querySelector('dialog[data-route="#o1/blueprints-2"]') as HTMLDialogElement;
    expect(d.open || d.hasAttribute('open')).toBe(true);
    expect([...d.querySelectorAll('img[data-blueprint]')].map((i) => i.getAttribute('alt'))).toEqual(CONCEPTS.o1?.[0]?.blueprints.map((b) => b.alt));
    expect(cls(d)).toContain('max-w-[430px]');
    act(() => { d.dispatchEvent(new Event('close')); });
    expect(document.activeElement).toBe(links[0]);
    window.location.hash = '';
  });
  it('no gallery without concepts, and no See blueprint inside any nearby-project card', () => {
    const { container } = mountGal(null);
    expect(container.querySelector('[data-gallery]')).toBeNull();
    const c2 = mountGal().container;
    expect(c2.querySelectorAll('[data-card] a[data-part="bp.button"]').length).toBe(0);
    expect(c2.querySelectorAll('[data-gallery]').length).toBe(2);
  });
  it('a page with no concepts key draws exactly the task-485 markup: the gallery parts alone draw nothing (survive-the-fix lock)', () => {
    const v = galView(null);
    expect('concepts' in v).toBe(false);
    const stripped = { ...v, sections: v.sections.map((x) => ({ ...x, parts: x.parts.filter((p) => !/^(gal|bp)\./.test(p.role)) })) };
    const html = render(<ReportPage view={v} footer={FOOTER} />).container.innerHTML;
    cleanup();
    expect(render(<ReportPage view={stripped} footer={FOOTER} />).container.innerHTML).toBe(html);
    expect(html).not.toContain('data-gallery');
  });
  it('slides from 2 on and the blueprints load lazily and decode async; slide 1 does not', () => {
    const { container } = mountGal();
    for (const b of ['GAL.2', 'GAL.3', 'GAL.4']) expect([slide(container, b).querySelector('img')?.getAttribute('loading'), slide(container, b).querySelector('img')?.getAttribute('decoding')]).toEqual(['lazy', 'async']);
    for (const i of container.querySelectorAll('img[data-blueprint]')) expect([i.getAttribute('loading'), i.getAttribute('decoding')]).toEqual(['lazy', 'async']);
    expect(slide(container, 'GAL.1').querySelector('img[loading]')).toBeNull();
  });
  it('arrow keys outside a track are not intercepted; inside the track they move it; Escape still closes the dialog path', () => {
    const { container } = mountGal();
    const outside = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    (container.querySelector('[data-section="title"]') as HTMLElement).dispatchEvent(outside);
    expect([outside.defaultPrevented, count(container)]).toEqual([false, '1 / 4']);
    const track = gal(container).querySelector('[data-gal-track]') as HTMLElement;
    fireEvent.keyDown(track, { key: 'End' });
    expect(count(container)).toBe('4 / 4');
    fireEvent.keyDown(track, { key: 'Home' });
    expect(count(container)).toBe('1 / 4');
    fireEvent.keyDown(track, { key: 'ArrowRight' });
    expect(count(container)).toBe('2 / 4');
  });
  it('the stacked animation and the inset fade end inside the existing reduced-motion block', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    const blocks = css.split('@media (prefers-reduced-motion: reduce) {').slice(1).map((b) => b.slice(0, b.indexOf('}\n}') + 1));
    expect(blocks.some((b) => b.includes('.report-gal-slide, .report-gal-dock { animation: none; }'))).toBe(true);
    expect(css).toContain('@supports (animation-timeline: view())');
  });
  it('the counter and caption chip text on the white chip meet 4.5:1, and a low-contrast plant fails', () => {
    const { container } = mountGal();
    const chip = cls(gal(container).querySelector('[data-gal-count]'));
    expect(chip).toEqual(expect.arrayContaining(['bg-report-card', 'text-report-soft']));
    expect(cls(slide(container, 'GAL.2').querySelector('figcaption'))).toEqual(expect.arrayContaining(['bg-report-card', 'text-report-soft']));
    expect(ratio(token('report-soft'), token('report-card'))).toBeGreaterThanOrEqual(4.5);
    expect(ratio(token('report-stage'), token('report-card'))).toBeLessThan(4.5); // the plant: the stage colour as text would fail
  });
  it('a failed concept picture removes its slide; a failed last blueprint closes its sheet and takes its See blueprint off', () => {
    const { container } = mountGal();
    act(() => { (slide(container, 'GAL.3').querySelector('img') as HTMLImageElement).dispatchEvent(new Event('error')); });
    expect(slide(container, 'GAL.3')).toBeNull();
    window.location.hash = '#o1/blueprints-4';
    act(() => { window.dispatchEvent(new HashChangeEvent('hashchange')); });
    const d = container.querySelector('dialog[data-route="#o1/blueprints-4"]') as HTMLDialogElement;
    act(() => { (d.querySelector('img[data-blueprint]') as HTMLImageElement).dispatchEvent(new Event('error')); });
    expect(d.open || d.hasAttribute('open')).toBe(false);
    expect((gal(container).querySelector('a[href="#o1/blueprints-4"]') as HTMLElement).hidden).toBe(true);
    window.location.hash = '';
  });
});

// task-525 C5 (MF-135, dated 2026-12-11; plan C5 (b), B5 :254-268): candidate 5's 768 px rules on child elements (the root and column strings stay pinned
// above). jsdom draws no layout, so these are class cases. The values that wait on a ruling (the spacing-step values, the column gap, the cover card, the tile
// pill) are not here.
// task-525 C4 ruling (grounder Sonnet-C4-G525, 2026-12-11): rulings 1, 2 and 5 on the web.
describe('task-525 the C4 ruling on the web gallery (MF-135)', () => {
  const golden = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'gallery.web.json'), 'utf8'));
  const CONCEPTS = golden.response_fixture.concepts as NonNullable<PageView['concepts']>;
  const galView = (): PageView => ({ ...(pageViewOf(golden.rendered_tree, { target: 'web' }, reportCtx) as PageView), concepts: CONCEPTS });
  it('ruling 1: the blueprint sheet takes its Back words from bp.back, so an option with no See details text still has them', () => {
    const v = galView();
    const noSize = { ...v, sections: v.sections.map((x) => (x.id === 'o1' ? { ...x, parts: x.parts.filter((p) => !p.role.startsWith('size.')) } : x)) };
    const { container } = render(<ReportPage view={noSize} footer={FOOTER} />);
    const backs = [...container.querySelectorAll('dialog[data-route^="#o1/blueprints-"] a[data-detail="close"]')].map((a) => a.textContent);
    expect(backs.length).toBeGreaterThan(0);
    for (const b of backs) expect(b).toBe('Hide details');
  });
  it('ruling 2: a blueprint is named once (its caption is hidden from assistive tech, the image keeps its alt)', () => {
    const { container } = render(<ReportPage view={galView()} footer={FOOTER} />);
    const f = container.querySelector('figure[data-block="blueprint"]') as HTMLElement;
    expect(f.querySelector('img')?.getAttribute('alt')).toBe(f.querySelector('figcaption')?.textContent);
    expect(f.querySelector('figcaption')?.getAttribute('aria-hidden')).toBe('true');
  });
  it('ruling 2: on a row with details inline (no sheet) no See blueprint link is drawn', () => {
    const v = galView();
    const { container } = render(<ReportPage view={{ ...v, layout: { ...(v.layout as Json), details_view: 'inline' } } as PageView} footer={FOOTER} />);
    expect(container.querySelectorAll('[data-gallery]').length).toBe(2);
    expect(container.querySelectorAll('a[data-part="bp.button"]').length).toBe(0);
  });
  it('ruling 5: See concepts and See blueprint end with the amber-ink chevron (B5 :1094-1095, .hint .chev :333)', () => {
    const { container } = render(<ReportPage view={galView()} footer={FOOTER} />);
    const chips = [container.querySelector('[data-gallery="o1"] button[data-toggle="gal-concepts"]'), container.querySelector('[data-gallery="o1"] a[data-part="bp.button"]')] as HTMLElement[];
    for (const c of chips) {
      const svg = c.lastElementChild as SVGElement;
      expect([svg.tagName.toLowerCase(), svg.getAttribute('aria-hidden'), svg.getAttribute('class')?.includes('text-report-amber-ink')]).toEqual(['svg', 'true', true]);
    }
  });
});

describe('task-525 C5 the 768 px rules on the web (MF-135)', () => {
  // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 rulings 1, 4 and 6; RR-1070, RR-1068, RR-1018; B5:102-103, :257, :265): from 768 px the key
  // tiles are left-aligned, padded 24/16/16, the pill at left 16, the tile grid 12 across and 0 down with the unit tile 24 below; the title tracks -0.035em.
  // Below 768 px every class is as built (the md: prefix only).
  it('768 px: key tiles left-aligned with the pill at left 16 and padding 24/16/16; tile grid gap 12/0, unit tile 24 below; title tracking -0.035em', () => {
    const { container } = mount('web');
    const k = (q: string): string[] => String((container.querySelector(q) as HTMLElement | null)?.className ?? '').split(' ');
    for (const c of ['md:justify-items-start', 'md:text-left', 'md:pt-6', 'md:px-4', 'md:pb-4', 'justify-items-center', 'text-center', 'pt-[18px]']) expect(k('[data-tile="size"]'), c).toContain(c);
    for (const c of ['md:left-4', 'md:translate-x-0', 'left-1/2', '-translate-x-1/2']) expect(k('[data-tile="size"] > :first-child'), c).toContain(c);
    const grid = String(container.querySelector('[data-tile="size"]')?.parentElement?.className ?? '').split(' ');
    for (const c of ['md:gap-x-3', 'md:gap-y-0', 'gap-[10px]']) expect(grid, c).toContain(c);
    for (const c of ['md:mt-6', 'mt-3', 'col-span-2']) expect(k('[data-tile="unit"]'), c).toContain(c);
    for (const c of ['md:tracking-[-0.035em]', 'tracking-[-0.02em]']) expect(k('[data-section="title"] h1'), c).toContain(c);
  });
  // task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 6, B5:369 .rc-cover .bpr-cover; grounder Sonnet-Cover-G525 ruling D): inside the
  // cover card the title size is the cover's clamp on the card's own width, the line height 34 and 46 from 768 px; prior pin 'md:text-[40px]/[46px]' (old-red value).
  it('intro title the cover clamp 28 to 48 (line 34, 46 from 768 px), address 18/26, key tile value 34/40, project card basis 260, lot-size box padding 32 from 768 px', () => {
    const { container } = mount('web');
    const c = (q: string): string => String((container.querySelector(q) as HTMLElement | null)?.className ?? '');
    for (const k of ['text-[length:clamp(28px,7.6cqi,48px)]', 'leading-[34px]', 'md:leading-[46px]']) expect(c('[data-section="title"] h1').split(' '), k).toContain(k);
    expect(c('[data-section="title"] h1')).not.toContain('md:text-[40px]/[46px]');
    expect(c('[data-section="address"] > div')).toContain('md:text-[18px]/[26px]');
    expect(c('[data-tile="size"] .tabular-nums')).toContain('md:text-[34px]/[40px]');
    expect(c('[data-section="lot_size"]')).toContain('md:p-8');
    expect(c('[data-section="lot_facts"] > div')).toContain('shadow-report-card');
    expect(c('dialog#report-sheet')).toContain('shadow-report-deep');
  });
  it('a neighbour project card takes a 260 px basis from 768 px', () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/components/report/ReportPage.tsx'), 'utf8');
    expect(/<article data-card=[^\n]*md:basis-\[260px\]/.test(src)).toBe(true);
  });
});

// task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b) and (d), section 7 (16); RR-1018; B5:1106 the side picture box): the From the side picture on the web. It
// draws inside the side face only with the server's view.picture part AND the option's signed side picture (no picture, no part: fe.41), in its two framings
// as the main picture, contained, with no caption chip. The view is the gallery page golden with the sides its response carried.
describe('task-525 C7 the From the side picture on the web (MF-135)', () => {
  const golden = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'gallery.web.json'), 'utf8'));
  const SIDES = golden.response_fixture.sides as Record<string, Record<string, unknown>>;
  const view = (sides: Record<string, unknown> | null = SIDES): PageView => ({ ...(pageViewOf(golden.rendered_tree, { target: 'web' }, reportCtx) as PageView), ...(sides ? { sides } : {}) } as PageView);
  const pics = (c: HTMLElement, o: string): HTMLElement[] => [...c.querySelectorAll(`#${o} [data-view="side"] [data-side-picture] figure[data-block="image"]`)] as HTMLElement[];
  it('o1 draws its side picture in both frames and o2 its phone frame, inside the side face, after its label, with no caption', () => {
    const { container } = render(<ReportPage view={view()} footer={FOOTER} />);
    expect(pics(container, 'o1').map((f) => f.dataset.frame)).toEqual(['phone', 'desktop']);
    expect(pics(container, 'o2').map((f) => f.dataset.frame)).toEqual(['phone']);
    expect(pics(container, 'o1')[0]?.querySelector('img')?.getAttribute('alt')).toBe(SIDES.o1?.alt);
    expect(container.querySelectorAll('[data-side-picture] figcaption').length).toBe(0);
    const face = container.querySelector('#o1 [data-view="side"]') as HTMLElement;
    expect(face.children[1]?.hasAttribute('data-side-picture')).toBe(true);
    expect(container.querySelectorAll('[data-side-picture]').length).toBe(2);
  });
  it('no side picture without the sides key, and none without the view.picture part', () => {
    expect(render(<ReportPage view={view(null)} footer={FOOTER} />).container.querySelector('[data-side-picture]')).toBeNull();
    cleanup();
    const v = view();
    const stripped = { ...v, sections: v.sections.map((x) => ({ ...x, parts: x.parts.filter((p) => p.role !== 'view.picture') })) };
    expect(render(<ReportPage view={stripped} footer={FOOTER} />).container.querySelector('[data-side-picture]')).toBeNull();
  });
});

// task-525 (MF-135 C7, the label commit, dated 2026-12-11; RR-1081 item 3, card Q5; grounder Sonnet-PhoneLabel-G525, web parity; B5:1106): the From the side
// labels on the web: a positioned span per label at the server's percent strings (inline left and top), its anchor class from the closed table, the Storeys
// pill number first then the word, Height and Main wall height the word then the bold value; the leader lines in one aria-hidden svg at the server's strings.
describe('task-525 C7 the From the side labels on the web (MF-135)', () => {
  const golden = JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'gallery.web.json'), 'utf8'));
  const SIDES = golden.response_fixture.sides as Record<string, { labels: Record<string, Record<string, string>> }>;
  const view = (): PageView => ({ ...(pageViewOf(golden.rendered_tree, { target: 'web' }, reportCtx) as PageView), sides: SIDES } as unknown as PageView);
  it('o1 draws three labels at the sent places with their anchors and two leader lines; o2 draws Storeys and Height and one line', () => {
    const { container } = render(<ReportPage view={view()} footer={FOOTER} />);
    const labels = (o: string) => [...container.querySelectorAll(`#${o} [data-side-picture] [data-side-label]`)] as HTMLElement[];
    expect(labels('o1').map((l) => [l.dataset.sideLabel, l.style.left, l.style.top])).toEqual(['storeys', 'height', 'wall'].map((k) => [k, SIDES.o1!.labels[k]!.across, SIDES.o1!.labels[k]!.down]));
    expect(labels('o1').map((l) => l.className.includes('-translate-x-1/2'))).toEqual([false, true, false]);
    expect(labels('o2').map((l) => l.dataset.sideLabel)).toEqual(['storeys', 'height']);
    expect(labels('o1')[0]!.textContent).toBe(`${golden.response_fixture.values['o1.side.storeys']}storeys`);
    expect(labels('o1')[1]!.textContent).toBe(`Height${golden.response_fixture.values['o1.side.height']}`);
    const lines = (o: string) => [...container.querySelectorAll(`#${o} [data-side-picture] svg[aria-hidden="true"] line`)] as SVGLineElement[];
    expect(lines('o1').map((l) => [l.getAttribute('x1'), l.getAttribute('y2')])).toEqual([[SIDES.o1!.labels.height!.from_across, SIDES.o1!.labels.height!.to_down], [SIDES.o1!.labels.wall!.from_across, SIDES.o1!.labels.wall!.to_down]]);
    expect(lines('o2')).toHaveLength(1);
  });
  it('no labels without the side picture labels, and none without the label parts', () => {
    const v = view();
    const noLabels = { ...v, sides: { o1: { ...SIDES.o1, labels: undefined }, o2: { ...SIDES.o2, labels: undefined } } } as unknown as PageView;
    expect(render(<ReportPage view={noLabels} footer={FOOTER} />).container.querySelector('[data-side-label]')).toBeNull();
    cleanup();
    const stripped = { ...v, sections: v.sections.map((x) => ({ ...x, parts: x.parts.filter((p) => !/^view\.(label|word)\./.test(p.role)) })) };
    expect(render(<ReportPage view={stripped} footer={FOOTER} />).container.querySelector('[data-side-label]')).toBeNull();
  });
});

// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.7 (dated note 2026-12-20), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-70.
// task-553 (MF-140 C2, dated 2026-12-20; RR-1192 item 3, RR-1195; draft v4 candidate 5 :1836-1841, RR-1070): on every target the How? block of Options 1 to 4
// holds the title, an ordered list whose three items each hold an aria-hidden glyph svg then the step text (the number is the browser counter on the dot, so
// no numeral is pinned), and the note. On a sheet target the How? dialog is named by the title: its aria-labelledby resolves to one element, Building bigger.
describe('task-553 the Building bigger sheet on the web (MF-140)', () => {
  const STEPS = ["You apply to the City's Committee of Adjustment for a minor variance.", 'Neighbours are notified and can comment at a public hearing.', 'The Committee decides. Its decision can be appealed.'];
  for (const target of TARGETS as string[]) {
    it(`${target}: Options 1 to 4 draw the title, three glyph steps in order and the note in the How? block`, () => {
      const { container } = mount(target);
      for (const o of ['o1', 'o2', 'o3', 'o4']) {
        const how = container.querySelector(`#${o} [data-how]`) as HTMLElement;
        expect([o, how?.querySelector('[data-part="bigger.how.h"]')?.textContent]).toEqual([o, 'Building bigger']);
        const items = [...(how?.querySelectorAll('ol > li') ?? [])] as HTMLElement[];
        expect([o, items.map((li) => [li.querySelector('svg')?.closest('[aria-hidden="true"]') !== null && li.querySelector('svg') !== null, li.querySelector('[data-part="bigger.how.steps"]')?.textContent])]).toEqual([o, STEPS.map((t) => [true, t])]);
        expect([o, how?.querySelector('[data-part="bigger.how.note"]')?.textContent]).toEqual([o, 'Approval is not guaranteed.']);
        const sheet = L[target].details_view === 'sheet' && L[target].details !== 'expanded';
        if (sheet) {
          const d = container.querySelector(`dialog[data-route="#${o}/how"]`) as HTMLDialogElement;
          const named = (d.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean).map((x) => container.querySelector(`[id="${x}"]`));
          expect([o, named.length, named[0]?.textContent]).toEqual([o, 1, 'Building bigger']);
        }
      }
    });
  }
});

// task-138 (MF-141; PLAN-138-v2 sections 3.1 and 3.6, 4.1 T14 and T15; RR-1222, RR-1225, RR-1228): the six renovation options on the web, read from the
// renovation page state (the six shown with the house details entered).
describe('task-138 the six renovation options on the web (MF-141)', () => {
  const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  const SUFFIX: Record<string, string> = { o7: ': Back', o9: ': Back and up', o10: ': Expand to the full envelope', o11: ': Gut job (envelope unchanged)', o12: ': Basement underpinning', o13: ': Basement renovation (no underpinning)' };
  const renoView = (target: string): PageView => pageViewOf(JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, `renovation.${target}.json`), 'utf8')).rendered_tree, { target }, reportCtx) as PageView;
  const HT = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json'), 'utf8')) as Record<string, string>; // the heart words, as the MF-106 block reads them
  /** T15: the See details controls of one option frame whose suffix is drawn visibly (not inside an sr-only span). */
  const visibleSuffix = (root: Element): string[] => [...root.querySelectorAll('[data-part="size.suffix"], [data-part="cost.suffix"]')].filter((e) => !e.classList.contains('sr-only')).map((e) => e.getAttribute('data-part') ?? '');
  it('the six draw with their titles and no number; Option 8 keeps its number; no renovation frame on the v21 lot', () => {
    const { container } = render(<ReportPage view={renoView('web')} footer={FOOTER} />);
    const ids = [...container.querySelectorAll('article[data-section="option"]')].map((e) => e.id);
    expect(ids).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', ...SIX, 'o8']);
    for (const id of SIX) expect([id, container.querySelector(`#${id} [data-title-row] [hidden]`)]).toEqual([id, null]);
    cleanup();
    const v21 = mount('web');
    expect([...v21.container.querySelectorAll('article[data-section="option"]')].map((e) => e.id)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o8']);
  });
  it('T14: the heart of a renovation frame is named by its title: Mark as favourite, Addition Back; planted: a frame with neither a label nor a title part is refused', () => {
    const heart = { favourite: 'o12', action: () => undefined, mark: HT['heart.mark'] as string, marked: HT['heart.marked'] as string };
    const { container } = render(<ReportPage view={renoView('web')} footer={FOOTER} heart={heart} />);
    const name = (id: string) => container.querySelector(`button[data-heart="${id}"]`)?.getAttribute('aria-label');
    expect(name('o7')).toBe(heart.mark.replace('{label}', 'Addition Back'));
    expect(name('o12')).toBe(heart.marked.replace('{label}', 'Basement Reno · With Underpinning'));
    expect(name('o1')).toBe(heart.mark.replace('{label}', 'Option 1'));
    cleanup();
    const v = renoView('web');
    const o10 = (v.sections as Json[]).find((x) => x.id === 'o10') as Json;
    o10.parts = (o10.parts as Json[]).filter((p) => p.role !== 'title');
    expect(() => render(<ReportPage view={v} footer={FOOTER} heart={heart} />)).toThrow(/o10.*neither a label nor a title part/);
  });
  it('T15: both See details controls of each of the six carry the spoken name See details and the suffix in an sr-only span; the suffix is never drawn; planted: a visible suffix node fails', () => {
    for (const target of ['web', 'admin'] as const) {
      const { container } = render(<ReportPage view={renoView(target)} footer={FOOTER} />);
      for (const id of SIX) {
        const frame = container.querySelector(`#${id}`)!;
        const named = [...frame.querySelectorAll('[data-part="size.suffix"], [data-part="cost.suffix"]')];
        if (L[target].details === 'expanded') { expect([target, id, named.length]).toEqual([target, id, 0]); continue; }
        expect([target, id, named.map((e) => [e.getAttribute('data-part'), e.textContent, e.className])]).toEqual([target, id, [['size.suffix', `See details${SUFFIX[id]}`, 'sr-only'], ['cost.suffix', `See details${SUFFIX[id]}`, 'sr-only']]]);
        expect(visibleSuffix(frame)).toEqual([]);
      }
      cleanup();
    }
    const { container } = render(<ReportPage view={renoView('web')} footer={FOOTER} />);
    const span = container.querySelector('#o7 [data-part="size.suffix"]')!;
    span.classList.remove('sr-only');
    expect(visibleSuffix(container.querySelector('#o7')!)).toEqual(['size.suffix']);
  });
  // task-138 (MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2, correction 2): while the panel is open the button's name is its visible Hide details: the island
  // hides the named span and un-hides the words; closed again, the spoken name returns. Planted twin: a named span left shown while open is caught.
  it('T15 open state (web, inline): the open See details is named Hide details, the suffix span hidden; closing restores the spoken name', () => {
    const v = renoView('mobile');
    const { container } = render(<ReportPage view={{ ...v, layout: { ...(v.layout as Json), details_view: 'inline' } } as PageView} footer={FOOTER} />);
    const btn = container.querySelector('#o7 button[data-toggle="panel"]') as HTMLButtonElement;
    const label = btn.querySelector('[data-label]') as HTMLElement;
    const named = btn.querySelector('[data-named]') as HTMLElement;
    const spoken = (): string => [label, named].filter((e) => !e.hidden && e.getAttribute('aria-hidden') !== 'true').map((e) => e.textContent).join('');
    expect([spoken(), label.getAttribute('aria-hidden'), named.hidden]).toEqual(['See details: Back', 'true', false]);
    fireEvent.click(btn);
    expect([spoken(), label.getAttribute('aria-hidden'), named.hidden]).toEqual(['Hide details', null, true]);
    named.hidden = false;
    expect(spoken()).not.toBe('Hide details');
    named.hidden = true;
    fireEvent.click(btn);
    expect(spoken()).toBe('See details: Back');
  });
});

// TA7 (task-554, MF-142; PLAN-554-v4 sections 3.1 to 3.4, 3.10 and AC12; RR-1224, RR-1225): the From above and From the side faces of the six renovation options
// on the web, read from the renovation page state, drawn by the existing faces and rows with no renderer edit. 375 px: jsdom draws no layout, so the class case is
// asserted in the form of the task-497 T7 case above: no face row and no size-sheet row of o7 carries a fixed or minimum width or a breakpoint class.
describe('TA7 task-554 the two faces on the six renovation options (MF-142)', () => {
  const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  const ROWS: Record<string, string[]> = { above: ['Addition', 'Width', 'Rear', 'Footprint'], side: ['Storeys', 'Height', 'Main wall height'] };
  const HEAD: Record<string, string> = { above: 'From above', side: 'From the side' };
  const O7: Record<string, string[]> = { above: ['14.2 ft (4.32 m)', '19.1 ft (5.81 m)', '19.9 ft (6.08 m)', '270 sq ft · 25 m²'], side: ['2', '18.2 ft (5.54 m)', '17.2 ft (5.24 m)'] };
  const golden = (target: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, `renovation.${target}.json`), 'utf8'));
  const view = (target: string, response?: Record<string, unknown>): PageView => pageViewOf(response ? buildPage(response, reportCtx) : golden(target).rendered_tree as Record<string, unknown>, { target }, reportCtx) as PageView;
  const WIDE = /(^|\s)(w-\[|min-w-|md:)/;
  for (const target of TARGETS as string[]) {
    it(`${target}: both faces on each of the six in the Option 1 row form; o7 shows its seven Back figures, the five read Not yet evaluated; o7's size sheet holds the seven rows with (estimated) under Addition; no fixed width (375 px class case)`, () => {
      const { container } = render(<ReportPage view={view(target)} footer={FOOTER} />);
      for (const id of SIX) {
        const faces = [...container.querySelectorAll(`#${id} [data-view]`)] as HTMLElement[];
        expect(faces.map((f) => f.dataset.view), `${target} ${id}`).toEqual(['above', 'side']);
        for (const f of faces) {
          const v = f.dataset.view as string;
          expect(f.firstElementChild?.textContent, `${target} ${id} ${v}`).toBe(HEAD[v]);
          expect([...f.querySelectorAll('dt')].map((d) => d.textContent), `${target} ${id} ${v}`).toEqual(ROWS[v]);
          const dds = [...f.querySelectorAll('dd')].map((d) => d.textContent);
          expect(dds, `${target} ${id} ${v}`).toEqual(id === 'o7' ? O7[v] : (ROWS[v] as string[]).map(() => 'Not yet evaluated'));
          for (const el of [f, ...f.querySelectorAll('*')]) expect(String(el.getAttribute('class') ?? ''), `${target} ${id} ${v}`).not.toMatch(WIDE);
        }
      }
      const sheet = container.querySelector('#o7 [data-panel] dl') as HTMLElement;
      const labels = [...sheet.querySelectorAll('dt')].map((d) => d.textContent);
      expect(labels.slice(4)).toEqual([...(ROWS.above as string[]), ...(ROWS.side as string[])]);
      const addition = [...sheet.children].find((r) => r.querySelector('dt')?.textContent === 'Addition') as HTMLElement;
      expect(addition.querySelector('dd')?.textContent).toBe('14.2 ft (4.32 m)(estimated)');
      for (const el of [sheet, ...sheet.querySelectorAll('*')]) expect(String(el.getAttribute('class') ?? ''), target).not.toMatch(WIDE);
    });
  }
  it('TA2 on the web: a Rear row with nothing stored reads the dash on the face and in the sheet, and the rows after it keep their own figures', () => {
    const r = JSON.parse(JSON.stringify(golden('web').response_fixture)) as { values: Record<string, string>; flags: Record<string, boolean> };
    delete r.values['o7.above.rear'];
    delete r.values['o7.row.rear'];
    const { container } = render(<ReportPage view={view('web', r as unknown as Record<string, unknown>)} footer={FOOTER} />);
    const dash = String(reportCtx.content.states.null_value);
    const pairsOf = (root: Element): string[][] => [...root.querySelectorAll('dl > div')].map((row) => [row.querySelector('dt')?.textContent ?? '', row.querySelector('dd')?.textContent ?? '']);
    expect(pairsOf(container.querySelector('#o7 [data-view="above"]')!)).toEqual([['Addition', O7.above![0]], ['Width', O7.above![1]], ['Rear', dash], ['Footprint', O7.above![3]]]);
    expect(pairsOf(container.querySelector('#o7 [data-view="side"]')!)).toEqual([['Storeys', '2'], ['Height', '18.2 ft (5.54 m)'], ['Main wall height', '17.2 ft (5.24 m)']]);
    expect(pairsOf(container.querySelector('#o7 [data-panel]')!).slice(6, 9)).toEqual([['Rear', dash], ['Footprint', '270 sq ft (25 m²)'], ['Storeys', '2']]);
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.10 and 5 TC9): the web is unchanged by the house details. ReportPage.tsx draws no house_details section (its
// switch default returns null), so the web page with house_details_open true or false is the same page, and holds no form control of the house details.
describe('TC9 task-556 the web page with the house details flag both ways', () => {
  const pageWith = (open: boolean): string => {
    const r = JSON.parse(JSON.stringify(JSON.parse(fs.readFileSync(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'v21.web.json'), 'utf8')).response_fixture)) as Json;
    r.flags = { ...(r.flags as Json), house_details_open: open, house_details_entered: false };
    if (open) r.house = { storeys: [{ value: 0.5, label: '0.5' }, { value: 1, label: '1' }, { value: 2, label: '2' }], start: 2, footprint_min_sqft: 100 };
    const t = buildPage(r, reportCtx);
    const { container } = render(<ReportPage view={pageViewOf(t, { target: 'web' }, reportCtx) as PageView} footer={FOOTER} />);
    const html = container.innerHTML;
    cleanup();
    return html;
  };
  it('the same page both ways, and no house details control on the web', () => {
    const on = pageWith(true);
    expect(on).toBe(pageWith(false));
    const add = String((reportCtx.content.page as Record<string, string>)['house.submit'] ?? 'Add details');
    expect(on).not.toContain(add);
    expect(on).not.toMatch(/<input[^>]*inputmode="numeric"/);
  });
});
