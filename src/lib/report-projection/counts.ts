// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-75 (the three category chips' data), FE-05 (single source: the server counts,
//            the client counts nothing), FE-74 (the house details lock).
//
// MF-145 (task-557, PLAN-557-v2 section 2.3) · the chip counts, PURE: no I/O, no clock, no option-id literal. One count per entry of the page table's
// categories list, in its order, over the option sections of that category that are in `ready`:
// - unitsOf: the counting unit is the roof form (RR-1312 "1. count roof forms"; RR-1326 "they can build either in all cases"), so a shown o3 or o4 counts
//   both forms whatever its stored roof arm. Undo, to count cards: return 1.
// - memberCounts: a shown member counts; a not yet evaluated member counts (RR-1327 item 1, NOT_EVALUATED_COUNTS); a hidden member counts only in a locked
//   category on a lot not known to be vacant (RR-1254 "6 with a lock like the mock"; RR-1326 "we assume if its not a vacant lot that an existing house
//   has 6 removation options"), so a lot marked vacant reads Renovate 0, locked (RR-1327 item 2). Undo of the vacant reading: delete the !s.vacant term.
// - lockedOf: a category with an unlock flag is locked until the server sends that flag exactly true (total: absent, null or non-boolean flags read locked).

/** One entry of the page table's categories list (report-page.json `categories`; the RS-16 gate checks its shape). */
export interface CountCategory { id: string; text: string; unlock_flag?: string }
/** The members of the page table the counts read: an option section's id, category and roof-form count. */
export interface CountSection { kind: string; id: string; category?: string; roof_forms?: number }
export interface CountsPage { categories: CountCategory[]; sections: CountSection[]; ready: string[] }
/** One chip's data on the page response (`counts`): the category id, its page-text word, the count and the lock. core.ts validCounts closes it. */
export interface CountItem { category: string; word: string; count: number; locked: boolean }
export interface CountsInput { page: CountsPage; hidden: readonly string[]; not_evaluated: readonly string[]; flags: Readonly<Record<string, unknown>> | null | undefined; texts: Readonly<Record<string, string>>; vacant: boolean }
interface MemberState { locked: boolean; vacant: boolean; hidden: readonly string[]; not_evaluated: readonly string[] }

/** RR-1327 item 1 ("1 yes"): a card shown as not yet evaluated counts on its chip. Undo: false. */
export const NOT_EVALUATED_COUNTS = true;

/** The one place the counting unit is decided: the section's roof-form count (RS-16 refuses a value that is not a whole number of 1 or more). */
export function unitsOf(section: CountSection): number {
  const n = section.roof_forms;
  return typeof n === 'number' && Number.isInteger(n) && n >= 1 ? n : 1;
}

/** Locked until the category's unlock flag is sent exactly true; a category with no unlock flag is never locked. Total over every flags value. */
export function lockedOf(c: CountCategory, flags: Readonly<Record<string, unknown>> | null | undefined): boolean {
  return typeof c.unlock_flag === 'string' && flags?.[c.unlock_flag] !== true;
}

/** Whether one ready member counts: shown (or not yet evaluated, per the constant), or hidden in a locked category on a lot not known to be vacant. */
export function memberCounts(id: string, s: MemberState, notEvaluatedCounts: boolean = NOT_EVALUATED_COUNTS): boolean {
  const shownCounts = !s.hidden.includes(id) && (notEvaluatedCounts || !s.not_evaluated.includes(id));
  return shownCounts || (s.locked && !s.vacant);
}

/** The chip data of one lot, one item per category in the table order. `notEvaluatedCounts` exists for the planted twin of the tests only. */
export function categoryCounts(input: CountsInput, notEvaluatedCounts: boolean = NOT_EVALUATED_COUNTS): CountItem[] {
  const { page, hidden, not_evaluated, flags, texts, vacant } = input;
  const ready = new Set(page.ready);
  return page.categories.map((c) => {
    const locked = lockedOf(c, flags);
    const count = page.sections
      .filter((x) => x.kind === 'option' && x.category === c.id && ready.has(x.id) && memberCounts(x.id, { locked, vacant, hidden, not_evaluated }, notEvaluatedCounts))
      .reduce((sum, x) => sum + unitsOf(x), 0);
    return { category: c.id, word: String(texts[c.text] ?? ''), count, locked };
  });
}
