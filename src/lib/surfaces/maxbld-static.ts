// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W9 (Terms, Privacy: plain pages) and dated note 2026-11-11 item 3
//            (support inbox = one admin setting; Terms and Privacy drafted and validated, lawyer before launch), §11b.2 (descriptor + content),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-18 (every string from content).
//
// MF-46 stage C · the MaxBLD static pages as data (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §12 folds 16, 18, 22). The mount files import
// this module (an allowed @/lib/ path, FE-31 C-2) instead of reaching scripts/ themselves (the MF-44 maxbld-web.ts pattern). One page per surface per
// state from the page table; the strings from the surface's own content file. A missing page or state throws (fail closed, never a blank page).
import pages from '../../../scripts/surfaces/_schema/static-page.json';
import help from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_help.content.json';
import terms from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_terms.content.json';
import privacy from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_privacy.content.json';
import maxbldError from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_maxbld_error.content.json';
import landing from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_landing.content.json';
import plans from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_plans.content.json';
import checkoutSuccess from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_checkout_success.content.json';
import checkoutCancel from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_checkout_cancel.content.json';
import account from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_account.content.json';
import accountDelete from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_account_delete.content.json';
import type { StaticPage, StaticPart, StaticValues } from '@/components/surfaces/web/StaticBinding';

/** The STATIC web surfaces and their content files (one per surface, beside its descriptor). */
export const STATIC_CONTENT: Readonly<Record<string, Record<string, string>>> = {
  web_help: help,
  web_terms: terms,
  web_privacy: privacy,
  web_maxbld_error: maxbldError,
  web_landing: landing, // MF-76 (dated 2026-11-11): the landing; its page is filled on the server (maxbld-landing.ts)
  // task-466 (MF-86, dated 2026-11-28): the plans, success and cancel pages; filled on the server (maxbld-subscribe.ts).
  web_plans: plans,
  web_checkout_success: checkoutSuccess,
  web_checkout_cancel: checkoutCancel,
  // task-468 (MF-52, dated 2026-11-28): the web Account page; filled on the server (maxbld-account.ts).
  web_account: account,
  // task-474 (MF-100, dated 2026-11-29): the web delete page (static, error) and the public page after Delete (scheduled).
  web_account_delete: accountDelete,
};

const PAGES = pages.pages as Record<string, Record<string, StaticPage>>;

/** The page and content of one surface in one state; an unknown surface or state throws. */
export function staticPage(surface: string, state: string): { page: StaticPage; content: Record<string, string> } {
  const page = PAGES[surface]?.[state];
  const content = STATIC_CONTENT[surface];
  if (!page || !content) throw new Error(`maxbld-static: no page for ${surface} ${state}`);
  return { page, content };
}

/** The document title of a page: the text of its title part (the same content key the page shows, so the key is never an orphan). */
export function staticTitle(surface: string, state: string): string {
  const { page, content } = staticPage(surface, state);
  const key = page.sections.flatMap((s) => s.parts).find((p) => p.role === 'title')?.content;
  const title = key === undefined ? undefined : content[key];
  if (title === undefined) throw new Error(`maxbld-static: no title for ${surface} ${state}`);
  return title;
}

/** MF-76's value rule, one home (dated 2026-11-12, MF-46 Help & Support contact): every part naming a server value that is absent is left out,
 * and a section left with no parts too; `keep` adds a surface's own rule for the parts that name no value (the landing's report regions). */
export function keepValued(page: StaticPage, values: StaticValues, keep: (p: StaticPart) => boolean = () => true): StaticPage {
  const kept = (p: StaticPart): boolean => (p.value === undefined ? keep(p) : Object.hasOwn(values, p.value));
  // task-466 (dated 2026-11-28): the page's other keys (look) are kept; a page with no look is unchanged.
  return { ...page, sections: page.sections.map((s) => ({ ...s, parts: s.parts.filter(kept) })).filter((s) => s.parts.length > 0) };
}

/**
 * task-466 (MF-86, PLAN-466-v1 section 4 B2; dated 2026-11-28): the plans sections after keepValued. A per or tax whose price was left out goes with
 * it (the binding draws a price only with its per and tax, Competition Act s.74.01(1.1), and throws on a per or tax alone), and a whole plan box
 * (from its name to the next name or the foot) is left out when it holds an action for a plan in `drop` (a plan with no Stripe price id). Every
 * other section is unchanged; a section left with no parts is left out.
 */
export function tidyPlans(page: StaticPage, drop: readonly string[] = []): StaticPage {
  const tidy = (parts: StaticPart[]): StaticPart[] => {
    const boxes: StaticPart[][] = [];
    const head: StaticPart[] = [];
    const tail: StaticPart[] = [];
    for (const p of parts) {
      if (p.role === 'foot') tail.push(p);
      else if (p.role === 'name') boxes.push([p]);
      else if (boxes.length === 0) head.push(p);
      else (boxes[boxes.length - 1] as StaticPart[]).push(p);
    }
    const kept: StaticPart[] = [...head];
    for (const b of boxes) {
      if (b.some((p) => p.role === 'action' && drop.includes(p.plan as string))) continue;
      for (const p of b) {
        const prev = kept[kept.length - 1]?.role;
        if (p.role === 'per' && prev !== 'price') continue;
        if (p.role === 'tax' && prev !== 'per') continue;
        kept.push(p);
      }
    }
    return [...kept, ...tail];
  };
  return {
    ...page,
    sections: page.sections.map((s) => (s.kind === 'plans' ? { ...s, parts: tidy(s.parts) } : s)).filter((s) => s.parts.length > 0),
  };
}
