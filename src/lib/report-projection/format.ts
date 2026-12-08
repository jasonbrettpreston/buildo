// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (every number from McBylaws; no maths in the UI: the SERVER
//            formats), FE-34 (the v21 page contract: a value part is a server-formatted string); docs/specs/02-web-admin/126_maxbld_surface_standard.md
//            11a.7; Spec 128 rule 16 (the server projects, the UI is glass).
//
// MB-93 · the FE-05 server formatter of the five v21 page rules (`area_sqft`, `area_m2`, `area_sqft_m2_paren`, `area_sqft_m2_dot`, `int`), written
// against the v21 synthetic golden strings ("2,670" / "sq ft" / "248 m²" / "2,670 sq ft (248 m²)" / "3,057 sq ft · 284 m²" / "3").
// Plan ~/Buildo-scratch/mcfrontend/PREVIEW/plan.md 9.2-9.3 (RG H1, Code HIGH-1, RG M1): it lives OUTSIDE the four directories the no-maths lock scans
// (src/tests/surfaces/report-no-maths.logic.test.ts), imports nothing, pins the digit grouping (a comma every three digits, the en-CA form) instead
// of an unpinned toLocaleString(), and returns the number and its unit as separate outputs (D-J). It shares only the factor value and the
// half-up rounding of mobile/src/lib/parcelCostFormat.ts (left untouched; a parity test pins the two). FIX.PROJ (task-372, D2): the factor is the
// registered pinned logic variable parcels_sqm_to_sqft (fe.44, core.8), read once by project.ts through pinned-settings.ts and PASSED IN as sqftPerM2. Honest refusals: a non-finite or negative
// number, an `int` value that is not a whole number, or an unknown rule format to null (the page shows the ruled null dash).

// task-491 (MF-108), dated 2026-12-03: len2 (task-484, RR-0661 Q7, metres to two decimals) is retired by RR-0706 (operator: "They all get the same treatment
// even the About the Lot"). Every report length uses len_ft_m_paren, the ONE length rule (RR-0705 item 1, "we need a standardized approach"; RR-0703 item 1):
// feet to one decimal first, metres to two decimals in brackets ("52.5 ft (16.01 m)"), half-up on both, the bracket shape of area_sqft_m2_paren. The feet
// factor is the registered pinned logic variable parcels_m_to_ft, PASSED IN as ftPerM (this file imports nothing). The one-decimal len1 of
// src/lib/parcels/display-rules.ts (the map card) is unchanged.
export const PAGE_RULES = ['area_sqft', 'area_m2', 'area_sqft_m2_paren', 'area_sqft_m2_dot', 'int', 'len_ft_m_paren'] as const;
export type PageRule = (typeof PAGE_RULES)[number];
/** One formatted value: `value` is the text of a value part; `unit` is the text of a `.unit` part (area_sqft only, D-J). */
export interface Formatted { value: string; unit?: string }

/** A whole, non-negative number with a comma every three digits ("1076" -> "1,076"). */
const grouped = (whole: number): string => {
  const digits = String(whole);
  let out = '';
  for (let i = 0; i < digits.length; i += 1) {
    const left = digits.length - i;
    out += digits[i];
    if (left > 1 && left % 3 === 1) out += ',';
  }
  return out;
};

/** A whole number of tenths (or hundredths) as grouped digits, a point and the fixed decimals ("5256", 1 -> "525.6"). */
const decimals = (units: number, places: 1 | 2): string => {
  const scale = places === 1 ? 10 : 100;
  return `${grouped(Math.floor(units / scale))}.${String(units % scale).padStart(places, '0')}`;
};

/** The rule's text for one stored number (square metres for the area rules; metres for len_ft_m_paren; a count for `int`), or null when it is refused.
 *  ftPerM (feet per metre) is read only by len_ft_m_paren, which refuses without a finite positive factor; the other rules ignore it. */
export function formatPageRule(rule: string, n: number, sqftPerM2: number, ftPerM?: number): Formatted | null {
  if (typeof sqftPerM2 !== 'number' || !Number.isFinite(sqftPerM2) || sqftPerM2 <= 0) return null;
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return null;
  const sqft = grouped(Math.round(n * sqftPerM2));
  const m2 = `${grouped(Math.round(n))} m²`;
  switch (rule) {
    case 'area_sqft':
      return { value: sqft, unit: 'sq ft' };
    case 'area_m2':
      return { value: m2 };
    case 'area_sqft_m2_paren':
      return { value: `${sqft} sq ft (${m2})` };
    case 'area_sqft_m2_dot':
      return { value: `${sqft} sq ft · ${m2}` };
    case 'int':
      return Number.isInteger(n) ? { value: grouped(n) } : null;
    case 'len_ft_m_paren': {
      if (typeof ftPerM !== 'number' || !Number.isFinite(ftPerM) || ftPerM <= 0) return null;
      return { value: `${decimals(Math.round(n * ftPerM * 10), 1)} ft (${decimals(Math.round(n * 100), 2)} m)` };
    }
    default:
      return null;
  }
}

/** K2 (operator 2026-11-13, "a new yes/no page rule ... the existing formatter pattern"): the closed TEXT rules. A text rule formats one stored
 *  non-number (a yes/no column; a confidence word of a stored reading) to the text of a value part; an unknown rule, or a value of the wrong
 *  kind, is refused (null: the page shows the ruled dash, Spec 78 section 6.6 rule 5). */
// task-484 (MF-106): text, a stored non-empty string shown as stored (the address number and street, the zone string; zoning is passed verbatim
// elsewhere too, consumer-lookup.ts); an empty or non-string value is refused (the dash).
export const TEXT_RULES = ['yes_no', 'confidence', 'text'] as const;
const CONFIDENCE_WORDS: Record<string, string> = { high: 'High confidence', medium: 'Medium confidence', 'medium-low': 'Medium-low confidence', low: 'Low confidence' };
/** The weakest first (M-481 words), so the weakest of several stored readings is the one shown. */
export const CONFIDENCE_ORDER = ['low', 'medium-low', 'medium', 'high'] as const;
export function formatTextRule(rule: string, v: unknown): string | null {
  if (rule === 'yes_no') return v === true ? 'Yes' : v === false ? 'No' : null;
  if (rule === 'text') return typeof v === 'string' && v.trim() !== '' ? v.trim() : null;
  if (rule === 'confidence') return typeof v === 'string' && Object.hasOwn(CONFIDENCE_WORDS, v) ? (CONFIDENCE_WORDS[v] as string) : null;
  return null;
}

/** task-484 (MF-106, the footer date commit; RR-0661 Q2): the page rule of the footer's Data as of date. It binds the bylaw_resolution_lots source only
 *  (project.ts pageBindings), and the producer fills the page text footer.data_as_of with the date (the words are a page text, never formatted on screen). */
export const DATA_DATE_RULE = 'data_date';
/** task-506 (MF-110 stage 2, FE-65; the coa_neighbours contract rules neighbours_answer -> coa_neighbours): the page rule of the answer to "Did the
 *  neighbours build bigger?". It binds the coa_neighbours source only (project.ts pageBindings), and the producer fills the page texts nbr.answer.* with the
 *  counts (int) and the reach (len_ft_m_paren): the sentence is a page text, never written on screen. */
export const NEIGHBOURS_RULE = 'neighbours_answer';
/** The day a stored timestamp falls on in Toronto, in the report's D Mon YYYY form ("30 Nov 2026"), as the approved report B.html line 962 draws the
 *  footer ("Data as of 11 Nov 2026"); task-484 round 1 fix (grounder G8-2, dated 2026-12-01): the day form is PASSED IN (this file imports nothing, as the
 *  factor is), and project.ts passes formatDateDmyFixed (src/lib/parcels/lot-size-entry.ts: the Toronto calendar day, a fixed month table), replacing the
 *  en-CA YYYY-MM-DD form of the loading screen's By-law results dated line (src/lib/parcels/what-we-checked.ts fmtDate).
 *  A value that is not a Date or a date string, or an invalid date, is refused (null: no value is sent). */
export function formatDataDate(v: unknown, dmy: (d: Date) => string): string | null {
  if (!(v instanceof Date) && typeof v !== 'string') return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : dmy(d);
}

/** task-522 (MF-127, FE-64 second member by dated note; RR-0867 item 3 Reading, RR-0794: draft v3 B-current.html:1812 draws the line): the page rule of
 *  the size sheet's version line. It binds the bylaw_resolution_lots column table_version only (project.ts pageBindings); the producer fills the page
 *  text panel.size.ver with the lot's by-law results date and the first 8 hex of its table_version. */
export const VERSION_RULE = 'version_line';
/** The hex characters of the version the line shows (the v3 form, "by-law data version 4e7ea5d1"): a slice length, not maths. */
const VERSION_HEX = 8;
/** task-522 (pure): the version line from the lot's by-law results date and its table_version (hex text), or null when either is absent or unreadable
 *  (no value is sent: the page shows the dash). {date} is the D Mon YYYY Toronto day (dmy, PASSED IN as for the footer date); {version} the first 8 hex. */
export function versionLine(resolvedAt: unknown, hex: unknown, text: string, dmy: (d: Date) => string): string | null {
  const date = formatDataDate(resolvedAt, dmy);
  if (date === null || typeof hex !== 'string' || !/^[0-9a-f]+$/.test(hex) || hex.length < VERSION_HEX) return null;
  const version = hex.slice(0, VERSION_HEX);
  return text.replace('{date}', () => date).replace('{version}', () => version);
}

/** task-522 (MF-127 commit 2; RR-0794: draft v3 B-current.html:1810 and :1845 draw the exception note; the v3 wording is the default pending RR-0742
 *  item 3): the page rule of the size sheet's exception note. It binds the parcels field exception_number only (project.ts pageBindings); the producer
 *  fills the page text panel.note.exception with the lot's exception number as stored (the F13 value, plain digits). */
export const EXCEPTION_NOTE_RULE = 'exception_note';
/** task-522 (pure): the exception note from the lot's exception number (text, as read: exception_number::text) and the page text, or null when the
 *  number is absent or blank (no value is sent: the note is left out by its flag). {number} is the number as stored, trimmed. */
export function exceptionNote(number: unknown, text: string): string | null {
  if (typeof number !== 'string' || number.trim() === '') return null;
  const n = number.trim();
  return text.replace('{number}', () => n);
}
