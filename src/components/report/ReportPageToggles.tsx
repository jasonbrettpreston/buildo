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

// A ref callback with cleanup (React 19), not an effect: it attaches the hashchange listener when the page mounts and removes it on unmount; the first sync opens a deep-linked sheet.
const attachRoute = (root: HTMLDivElement | null): (() => void) | undefined => {
  const win = root?.ownerDocument.defaultView;
  if (!root || !win) return undefined;
  const on = (): void => syncRoute(root);
  win.addEventListener('hashchange', on);
  on();
  return () => win.removeEventListener('hashchange', on);
};

export function ReportPageToggles({ children }: { children: ReactNode }): ReactElement {
  const onClick = (e: MouseEvent<HTMLDivElement>): void => {
    const root = e.currentTarget;
    const target = e.target as Element;
    if (target instanceof HTMLDialogElement) { closeSheet(target); return; } // a click on the backdrop lands on the dialog itself
    const btn = target.closest('button[data-toggle]') as HTMLButtonElement | null;
    if (!btn) return;
    const kind = btn.dataset.toggle;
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
      const opener = panel ? (scope.querySelector(`button[data-toggle="panel"][aria-controls="${panel.id}"]`) as HTMLButtonElement | null) : null;
      if (opener) { setPanel(root, opener, false); opener.focus(); }
      return;
    }
    if (kind === 'panel') {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      for (const other of scope.querySelectorAll('button[data-toggle="panel"]')) if (other !== btn) setPanel(root, other as HTMLButtonElement, false);
      setPanel(root, btn, open);
    }
  };
  // A12: Escape closes the open sheet (the native modal does this too; this covers the no-showModal path) and focus returns to the opener.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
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
