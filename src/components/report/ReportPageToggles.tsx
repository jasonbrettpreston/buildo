'use client';
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 5.3 (client is glass: UI state only, no data, no maths), 11a.7 (dated note 2026-11-09, MF-14);
//            approved mock v21 behaviour (open-questions.md "mock v13 details panels": "Hide details" while open, one panel open per option; "mock v21: APPROVED": the Add lot size sheet).
//
// MF-57 · McFrontend queue. The one client island of the v21 report page: a delegated click handler over the server-rendered page. It reads only
// data attributes the server wrote (data-toggle, aria-controls, data-open-label, data-closed-label) and toggles `hidden`, aria-expanded and the
// native <dialog>. No field, no value, no layout decision: those are the server's (ReportPage reads the layout row).
import { useState, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode } from 'react';

const byId = (root: Element, id: string | null): HTMLElement | null => (id ? root.ownerDocument.getElementById(id) : null);

const setPanel = (root: Element, btn: HTMLButtonElement, open: boolean): void => {
  const panel = byId(root, btn.getAttribute('aria-controls'));
  if (panel) panel.hidden = !open;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  const label = btn.querySelector('[data-label]');
  const text = open ? btn.dataset.openLabel : btn.dataset.closedLabel;
  if (label && text !== undefined) label.textContent = text;
  // task-138 (MF-141 C2, dated 2026-12-20; plan 3.1, T15; route ruling Sonnet-Route-138-C2): a renovation tile's See details carries its spoken name in an sr-only span
  // (data-named) with the visible words aria-hidden; while open the name would contradict the visible Hide details, so the span is hidden and the words are read.
  const named = btn.querySelector<HTMLElement>('[data-named]');
  if (named && label) { named.hidden = open; if (open) label.removeAttribute('aria-hidden'); else label.setAttribute('aria-hidden', 'true'); }
};

// MF-19 accessibility fold A12 (WCAG 2.4.3, 2.4.11): while the sheet is open every sibling of the dialog is inert (on top of the native modal, and
// the only containment where showModal is missing), and on ANY close (Cancel, Escape, the backdrop, the dialog's own close) inert is lifted and
// focus returns to the Add lot size button.
// task-521 (MF-126): the sections sit in an inner column beside the This lot box, so the siblings are taken at every level from the dialog up to the
// data-report-page root (the box is a sibling of the column, and is inert too); prior form: the dialog's own siblings only.
const siblingsOf = (dlg: HTMLDialogElement): Element[] => {
  const out: Element[] = [];
  for (let el: Element = dlg; el.parentElement && !el.hasAttribute('data-report-page'); el = el.parentElement) out.push(...[...el.parentElement.children].filter((e) => e !== el));
  return out;
};
const restore = (root: Element, dlg: HTMLDialogElement): void => {
  for (const s of siblingsOf(dlg)) s.removeAttribute('inert');
  (root.querySelector(`[data-toggle="sheet"][aria-controls="${dlg.id}"]`) as HTMLElement | null)?.focus();
};
const openSheet = (root: Element, dlg: HTMLDialogElement): void => {
  for (const s of siblingsOf(dlg)) s.setAttribute('inert', '');
  dlg.addEventListener('close', () => restore(root, dlg), { once: true });
  if (typeof dlg.showModal === 'function') dlg.showModal();
  else dlg.setAttribute('open', '');
  dlg.querySelector('input')?.focus();
};
const closeSheet = (dlg: HTMLDialogElement): void => {
  if (typeof dlg.close === 'function') { dlg.close(); return; } // fires close -> restore
  dlg.removeAttribute('open');
  dlg.dispatchEvent(new Event('close'));
};

// MF-83 (FE-43, FE-36): a See details sheet is a dialog with its own address (data-route = the hash, #<option>/<panel>). The route is the one source of truth:
// the hash opens the dialog whose data-route equals it and closes every other (Back, a link, a deep link on load); any close (Back link, Escape, the backdrop)
// puts the hash on the option and returns focus to the opener link. Native showModal contains focus and makes the rest of the page inert.
const syncRoute = (root: Element): void => {
  const hash = root.ownerDocument.defaultView?.location.hash ?? '';
  for (const d of root.querySelectorAll<HTMLDialogElement>('dialog[data-route]')) {
    const route = d.getAttribute('data-route') ?? '';
    const isOpen = d.open || d.hasAttribute('open');
    if (route === hash && !isOpen) {
      d.addEventListener('close', () => {
        const win = root.ownerDocument.defaultView;
        if (win && win.location.hash === route) win.history.replaceState(null, '', `#${route.slice(1).split('/')[0]}`);
        (root.querySelector(`a[data-detail="open"][href="${route}"]`) as HTMLElement | null)?.focus();
      }, { once: true });
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (route !== hash && isOpen) {
      if (typeof d.close === 'function') d.close();
      else { d.removeAttribute('open'); d.dispatchEvent(new Event('close')); }
    }
  }
};

// task-525 (MF-135; RR-1011 item 2; B5:2170-2185 for what it does, not how: B5 scrolls by offset arithmetic, which FE-05 bans): the concept gallery. One
// function applies a slide's state from the attributes the server wrote on it (data-first, data-last, data-count): the counter text, Previous and Next
// disabled at their ends, the inset shown off slide 1, See concepts shown on slide 1; the slide in view is marked data-current (its caption shows). It counts
// nothing. A control moves the track with scrollIntoView (behavior auto, so reduced motion holds) and applies the target slide at once, so the controls
// follow taps where no IntersectionObserver runs; where one runs it applies the slide that comes fully into view (threshold 1).
const slidesOf = (box: Element): HTMLElement[] => [...box.querySelectorAll<HTMLElement>('[data-slide]')];
const applySlide = (box: Element, slide: HTMLElement): void => {
  for (const x of slidesOf(box)) if (x === slide) x.setAttribute('data-current', 'true'); else x.removeAttribute('data-current');
  const first = slide.dataset.first === 'true';
  const count = box.querySelector('[data-gal-count]');
  if (count && slide.dataset.count !== undefined) count.textContent = slide.dataset.count;
  const btn = (k: string): HTMLButtonElement | null => box.querySelector<HTMLButtonElement>(`button[data-toggle="${k}"]`);
  const [prev, next, dock, concepts] = [btn('gal-prev'), btn('gal-next'), btn('gal-dock'), btn('gal-concepts')];
  if (prev) prev.disabled = first;
  if (next) next.disabled = slide.dataset.last === 'true';
  if (dock) dock.hidden = first;
  if (concepts) concepts.hidden = !first;
};
const goTo = (box: Element, slide: Element | null | undefined): void => {
  if (!(slide instanceof HTMLElement) || !slide.hasAttribute('data-slide')) return;
  if (typeof slide.scrollIntoView === 'function') slide.scrollIntoView({ behavior: 'auto', inline: 'start', block: 'nearest' });
  applySlide(box, slide);
};
const currentOf = (box: Element): HTMLElement | undefined => box.querySelector<HTMLElement>('[data-slide][data-current]') ?? slidesOf(box)[0];
const GAL_MOVES: Record<string, (box: Element) => Element | null | undefined> = {
  'gal-prev': (box) => currentOf(box)?.previousElementSibling,
  'gal-next': (box) => currentOf(box)?.nextElementSibling,
  'gal-dock': (box) => slidesOf(box)[0],
  'gal-concepts': (box) => slidesOf(box)[0]?.nextElementSibling,
};
const GAL_KEYS: Record<string, (box: Element) => Element | null | undefined> = {
  ArrowLeft: GAL_MOVES['gal-prev'] as (box: Element) => Element | null | undefined,
  ArrowRight: GAL_MOVES['gal-next'] as (box: Element) => Element | null | undefined,
  Home: (box) => slidesOf(box)[0],
  End: (box) => slidesOf(box).reverse()[0],
};
const watchGalleries = (root: Element, win: Window): (() => void) | undefined => {
  const IO = (win as Window & { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver;
  if (typeof IO !== 'function') return undefined;
  const observers = [...root.querySelectorAll('[data-gallery]')].map((box) => {
    const io = new IO((entries) => {
      for (const e of entries) if (e.isIntersecting && e.target instanceof HTMLElement) applySlide(box, e.target);
    }, { root: box.querySelector('[data-gal-track]'), threshold: 1 });
    for (const x of slidesOf(box)) io.observe(x);
    return io;
  });
  return () => { for (const io of observers) io.disconnect(); };
};

// A ref callback with cleanup (React 19), not an effect: it attaches the hashchange listener when the page mounts and removes it on unmount; the first sync opens a deep-linked sheet.
// task-525: the same callback starts the gallery observers behind a feature check and disconnects them in its cleanup.
const attachRoute = (root: HTMLDivElement | null): (() => void) | undefined => {
  const win = root?.ownerDocument.defaultView;
  if (!root || !win) return undefined;
  const on = (): void => syncRoute(root);
  win.addEventListener('hashchange', on);
  on();
  const unwatch = watchGalleries(root, win);
  return () => { win.removeEventListener('hashchange', on); unwatch?.(); };
};

// task-132 (MF-119 C2; RR-0632; plan 2.5): a panel may have two openers (Option 4: the size tile and the Suite Size box both open the size panel). The
// openers of one panel never close each other and always show the same state; Hide returns focus to the opener that opened the panel (UI state only:
// which button was pressed, held per panel element and dropped with it).
const openersOf = (scope: Element, panelId: string | null): HTMLButtonElement[] =>
  panelId ? [...scope.querySelectorAll<HTMLButtonElement>('button[data-toggle="panel"]')].filter((b) => b.getAttribute('aria-controls') === panelId) : [];
const openedBy = new WeakMap<Element, HTMLButtonElement>();

export function ReportPageToggles({ children }: { children: ReactNode }): ReactElement {
  const onClick = (e: MouseEvent<HTMLDivElement>): void => {
    const root = e.currentTarget;
    const target = e.target as Element;
    if (target instanceof HTMLDialogElement) { closeSheet(target); return; } // a click on the backdrop lands on the dialog itself
    const btn = target.closest('button[data-toggle]') as HTMLButtonElement | null;
    if (!btn) return;
    const kind = btn.dataset.toggle;
    const move = kind ? GAL_MOVES[kind] : undefined;
    if (move) { const box = btn.closest('[data-gallery]'); if (box) goTo(box, move(box)); return; }
    if (kind === 'sheet') { const d = byId(root, btn.getAttribute('aria-controls')); if (d instanceof HTMLDialogElement) openSheet(root, d); return; }
    if (kind === 'sheet-close') { const d = btn.closest('dialog'); if (d) closeSheet(d); return; }
    if (kind === 'how') { setPanel(root, btn, btn.getAttribute('aria-expanded') !== 'true'); return; }
    // task-520 (MF-125; FE-45 device state): a By-laws that apply chip. It marks itself pressed and the other chips of its list not pressed, and shows only the
    // group of its category (All shows every group). It reads only the data attributes the server wrote; it counts nothing and stores nothing.
    if (kind === 'chip') {
      const list = byId(root, btn.getAttribute('aria-controls'));
      if (!list) return;
      const cat = btn.dataset.cat ?? 'all';
      for (const c of list.querySelectorAll('button[data-toggle="chip"]')) c.setAttribute('aria-pressed', c === btn ? 'true' : 'false');
      for (const g of list.querySelectorAll<HTMLElement>('[data-cat]:not(button)')) g.hidden = cat !== 'all' && g.dataset.cat !== cat;
      return;
    }
    const scope = btn.closest('[data-section="option"]');
    if (!scope) return;
    if (kind === 'hide') {
      const panel = btn.closest('[data-panel]');
      const mine = panel ? openersOf(scope, panel.id) : [];
      for (const o of mine) setPanel(root, o, false);
      const back = (panel ? openedBy.get(panel) : undefined) ?? mine[0];
      if (back && mine.includes(back)) back.focus();
      return;
    }
    if (kind === 'panel') {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      const controls = btn.getAttribute('aria-controls');
      for (const other of scope.querySelectorAll<HTMLButtonElement>('button[data-toggle="panel"]')) if (other.getAttribute('aria-controls') !== controls) setPanel(root, other, false);
      for (const o of openersOf(scope, controls)) setPanel(root, o, open);
      const panel = byId(root, controls);
      if (panel && open) openedBy.set(panel, btn);
    }
  };
  // A12: Escape closes the open sheet (the native modal does this too; this covers the no-showModal path) and focus returns to the opener.
  // task-525: the arrow keys, Home and End move a gallery only when the key is pressed inside its track (no preventDefault elsewhere, so the sheet inputs keep theirs).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const track = (e.target as Element).closest('[data-gal-track]');
    const box = track?.closest('[data-gallery]');
    const key = Object.hasOwn(GAL_KEYS, e.key) ? GAL_KEYS[e.key] : undefined;
    if (box && key) { e.preventDefault(); goTo(box, key(box)); return; }
    if (e.key !== 'Escape') return;
    const d = (e.target as Element).closest('dialog');
    if (d && (d.open || d.hasAttribute('open'))) { e.preventDefault(); closeSheet(d); }
  };
  // The handlers only delegate clicks of the buttons inside (keyboard activation of a button fires click) and Escape in the sheet; the wrapper itself is not interactive.
  return <div ref={attachRoute} onClick={onClick} onKeyDown={onKeyDown}>{children}</div>;
}

// task-485 (MF-130; plan section 3 "Web failure"; fe.54, grounder E15): one picture of the report page (an option's box picture in one framing, or a glance or box
// tile). A failed load removes the figure and its caption, so the box shows the MF-38 empty state; UI state only (the load outcome), no data. The preview card
// and the print row keep ReportView's plain Picture.
export function PictureImg({ frame, field, src, alt, figure, img, caption, captionClass }: { frame: string; field: string; src: string; alt: string; figure: string; img: string; caption?: string | undefined; captionClass: string }): ReactElement | null {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure data-block="image" data-frame={frame} data-image-field={field} className={figure}>
      {/* eslint-disable-next-line @next/next/no-img-element -- MF-38 plan D-5: a native img for the server-signed link */}
      <img src={src} alt={alt} className={img} onError={() => setFailed(true)} />
      {caption !== undefined ? <figcaption className={captionClass}>{caption}</figcaption> : null}
    </figure>
  );
}

// task-525 (MF-135; plan C4 (a); fe.54): one concept slide of a gallery. Its picture is contained, lazy and decoded off the main thread (slides from 2 on),
// with its caption chip; a failed load removes the whole slide with its See blueprint (UI state only, the load outcome). The counter texts the server wrote
// are not recomputed (FE-05), so a removed middle slide leaves a gap in the i / n read (plan section 12).
export function GallerySlide({ attrs, label, className, src, alt, caption, captionClass, children }: { attrs: Record<string, string | undefined>; label: string; className: string; src: string; alt: string; caption?: string | undefined; captionClass: string; children?: ReactNode }): ReactElement | null {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure {...attrs} role="group" aria-roledescription="slide" aria-label={label} className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element -- MF-38 plan D-5: a native img for the server-signed link */}
      <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-full w-full object-contain" onError={() => setFailed(true)} />
      {caption !== undefined ? <figcaption className={captionClass}>{caption}</figcaption> : null}
      {children}
    </figure>
  );
}

// task-525 (RR-1079 item 2; plan C4 (c)): one blueprint in its sheet, contained, as wide as the panel, its alt words under it. A failed load removes it;
// when no blueprint of the sheet is left, the sheet closes (the address goes back to the option) and that concept's See blueprint comes off.
export function BlueprintImg({ src, alt, route }: { src: string; alt: string; route: string }): ReactElement | null {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const onError = (e: { currentTarget: HTMLImageElement }): void => {
    const img = e.currentTarget;
    img.setAttribute('data-failed', 'true');
    const dlg = img.closest('dialog');
    if (dlg && !dlg.querySelector('img[data-blueprint]:not([data-failed])')) {
      const doc = dlg.ownerDocument;
      for (const a of doc.querySelectorAll<HTMLElement>(`a[data-detail="open"][href="${route}"]`)) a.hidden = true;
      const win = doc.defaultView;
      if (win && win.location.hash === route) win.history.replaceState(null, '', `#${route.slice(1).split('/')[0]}`);
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
    setFailed(true);
  };
  return (
    <figure data-block="blueprint" className="m-0 grid gap-1">
      {/* eslint-disable-next-line @next/next/no-img-element -- MF-38 plan D-5: a native img for the server-signed link */}
      <img data-blueprint src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full object-contain" onError={onError} />
      {/* C4 ruling 2 (grounder Sonnet-C4-G525): the words are the image's alt; the visible caption repeats them, so it is hidden from assistive tech. */}
      <figcaption aria-hidden="true" className="text-[13px]/[18px] text-report-muted">{alt}</figcaption>
    </figure>
  );
}
