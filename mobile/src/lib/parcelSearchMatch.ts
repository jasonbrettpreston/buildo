// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §2.6 (the shape drives the client
//            state machine), §2.9 (Toronto scoping is UX, not security)
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1 (SEARCH archetype)
//            Surface S-002 `mobile_parcel_search` · contract C-001 `contract_parcels_lookup`
//
// THE MATCH-TYPE RULING (operator, 2026-09-16).
// The search screen branches on a match TYPE, never on a result COUNT. This module is the only
// place in the app where a count is ever read, and it exists so that the screen cannot be written
// any other way.
//
//   unique          -> navigate straight to the lot; no intermediate screen, no saved-home step
//   text_candidates -> a capped candidate list with the differing part highlighted; beyond the
//                      cap, ask for a house number instead of listing
//   multi_parcel    -> map: every linked parcel polygon drawn and tappable, address pin, one line
//                      of lot facts per polygon
//   unlinked        -> map: pin + surrounding parcels faint and tappable + a VISIBLE "no lot is
//                      linked to this address" state. NEVER a silent nearest-polygon fallback
//   intersection    -> map: the corner lots highlighted, no list
//
// MF-53 (Spec 100 §2.6 dated note 2026-11-11; D-2 a, operator 2026-11-10): THE SERVER NOW NAMES THE OUTCOME. `GET /api/parcels/lookup?q=`
// returns `resolution` ('unique' | 'text_candidates' | 'multi_parcel' | 'unlinked' | 'no_match') and, for the two map kinds, a `map` block.
// `deriveMatchType` obeys it; `no_match` still falls through to the intersection query shape (the server has no intersection parsing), and a
// server `text_candidates` now beats the intersection shape. The text below describes the payload BEFORE MF-53 and the client derivation,
// which still runs when `resolution` is absent (a payload from an older server). Prior text kept.
// Dated 2026-11-24 (task-450 SEARCHFIX.2, Q19; GROUNDER-QUESTIONS.md:73; prior text kept): the client derivation is deleted, as its TODO(contract)
// ordered; a payload without `resolution` reads as the server's no_match (or the intersection shape). The server always sends it (lookup-flow.ts).
//
// WHAT THE SERVER ACTUALLY SENDS TODAY, measured.
// `GET /api/parcels/lookup?q=` returns `{ match, candidates, warnings, parcel }`. `match.matchType`
// is the closed enum `'exact' | 'typeahead' | 'direct'` (src/app/api/parcels/lookup/types.ts, via
// src/app/api/admin/parcels/lookup/types.ts) — it does NOT carry the five ruled types, and
// `resolveAddress` (src/lib/admin/parcel-lookup.ts) collapses every ambiguity into `candidates[]`
// with no intersection parsing and no address-point fan-out signal.
//
// Three of the five are therefore derivable client-side today; TWO ARE NOT:
//   * multi_parcel — needs the API to distinguish "one address point -> N parcels" from
//                    "N separate text matches". Indistinguishable in the current payload.
//   * unlinked     — needs the API to distinguish "address resolved, no parcel linked" from
//                    "address did not resolve at all". Both arrive as zero candidates.
// Per the operator's ruling §3 the API is NOT changed in this pass (different domain, different
// committer). `deriveMatchType` is written SERVER-VALUE-FIRST so that the moment the contract
// carries a real resolution type, that value wins and the derivation below is dead code.
//
// Widening `ParcelMatchSchema.matchType` in mobile/src/lib/schemas.ts is the one further change
// needed for the server value to reach here: the client parse is a plain `z.object`, so an
// unrecognised `matchType` is rejected by the enum rather than passed through.

import type { ParcelCandidate, ConsumerParcelLookupResult, ParcelToolEntitlement } from '@/lib/schemas';
import { ApiError, RateLimitError, ReportLimitError, SubscriptionRequiredError } from '@/lib/errors';
import { addrParam } from '@/lib/lotForm';
import { parcelSearchPath, type EntitlementLine } from './parcelSearchCore';

// ── The Toronto-only rule (operator ruling 2026-09-16 (b)) ──────────────────
//
// MaxBLD has NO home-base concept and the owner's location does not matter. The only geography
// rule is about the ADDRESS BEING SEARCHED: outside Toronto is a visible refusal, not a miss.
//
// WHY THE EXISTING CHECK CANNOT SERVE. `isInsideToronto` / `TORONTO_BOUNDS`
// (mobile/src/lib/onboarding/snapCoord.ts) take a lat/lng. A SEARCH surface has a STRING that has
// not been geocoded — there are no coordinates to test. It also lives in the lead-gen onboarding
// module, so importing it into the parcel product would be new scope-A leakage of exactly the kind
// ruling (a) forbids. The rule below is therefore string-shaped and lives in the parcel product.
//
// Toronto is the only Canadian city whose postal codes begin with `M`, which makes the forward
// sortation area a hard signal. The municipality list is applied ONLY to the city position (after
// the first comma) — deliberately, because Markham, Milton and Hamilton are all ALSO Toronto street
// names, and "26 Markham St" must not be refused. A bare "123 Main St Mississauga" with no comma
// is not caught here; it reaches the server and misses. That is a stated limitation, not an
// oversight — a broader match would refuse real Toronto addresses.

/** Toronto and its six pre-amalgamation municipalities — all genuinely in the corpus. */
export const TORONTO_MUNICIPALITIES = [
  'toronto',
  'north york',
  'east york',
  'scarborough',
  'etobicoke',
  'york',
] as const;

/** Neighbouring municipalities that are NOT in the corpus. Checked in the city position only. */
export const NON_TORONTO_MUNICIPALITIES = [
  'mississauga', 'brampton', 'caledon', 'vaughan', 'woodbridge', 'concord', 'maple',
  'thornhill', 'markham', 'unionville', 'richmond hill', 'aurora', 'newmarket',
  'king city', 'stouffville', 'whitchurch-stouffville', 'uxbridge', 'georgina',
  'east gwillimbury', 'pickering', 'ajax', 'whitby', 'oshawa', 'clarington',
  'bowmanville', 'oakville', 'burlington', 'milton', 'halton hills', 'georgetown',
  'hamilton', 'barrie', 'guelph', 'kitchener', 'waterloo', 'cambridge', 'london',
  'ottawa', 'kingston', 'windsor', 'niagara falls', 'st catharines',
] as const;

function containsMunicipality(city: string, name: string): boolean {
  return new RegExp(`(^|[^a-z])${name.replace(/[-]/g, '[- ]')}($|[^a-z])`, 'i').test(city);
}

/**
 * Is the searched ADDRESS outside Toronto? Two independent signals, either sufficient:
 *   1. a Canadian forward sortation area whose first letter is not `M`
 *   2. a known non-Toronto municipality in the city position (after the first comma)
 * A Toronto municipality in the city position always wins — "Scarborough" is Toronto.
 */
export function isOutsideToronto(query: string): boolean {
  const q = query.trim();
  if (!q) return false;

  // 1. Postal FSA. Toronto is the only M. Requires a digit so "St A" cannot match.
  const fsa = q.toUpperCase().match(/(^|[^A-Z0-9])([A-Z])\d[A-Z]($|[^A-Z0-9])/);
  if (fsa && fsa[2] !== 'M') return true;

  // 2. City position only — never the street position (see the note above).
  const comma = q.indexOf(',');
  if (comma === -1) return false;
  const city = q.slice(comma + 1).toLowerCase();
  if (!city.trim()) return false;
  if (TORONTO_MUNICIPALITIES.some((n) => containsMunicipality(city, n))) return false;
  return NON_TORONTO_MUNICIPALITIES.some((n) => containsMunicipality(city, n));
}

/** The five types the operator ruled on. Order is the ruling's order. */
export const PARCEL_MATCH_TYPES = [
  'unique',
  'text_candidates',
  'multi_parcel',
  'unlinked',
  'intersection',
] as const;

export type ParcelMatchType = (typeof PARCEL_MATCH_TYPES)[number];

/**
 * What the screen renders. The five ruled types, plus the two non-match states that are not
 * match types at all: nothing typed yet, and a query that resolved to nothing (the `miss` state
 * the descriptor already declares, rendered as `parcel-search-empty`).
 */
export type ParcelSearchOutcome = ParcelMatchType | 'idle' | 'no_match' | 'outside_toronto';

/**
 * The one type guard for the ruled vocabulary. Exported so the map surface narrows its `kind` route
 * param with the SAME guard the search surface derives with — two copies would have to be kept in
 * step by hand every time the enum changes.
 */
export function isParcelMatchType(v: unknown): v is ParcelMatchType {
  return typeof v === 'string' && (PARCEL_MATCH_TYPES as readonly string[]).includes(v);
}

/**
 * Is this query an intersection ("Queen & Spadina", "King and Bathurst") rather than an address?
 *
 * Deliberately conservative: a leading house number means the user typed an address, so
 * "123 King and Queen Apartments" is NOT an intersection. Both sides must be non-trivial, which
 * rejects a trailing conjunction ("Queen and").
 *
 * This is the one branch derived from the QUERY rather than the response, and it is sound because
 * `parseFreeTextAddress` has no intersection handling at all — an intersection query always
 * resolves to nothing server-side, so without this branch it would render as a flat "not found".
 */
export function isIntersectionQuery(query: string): boolean {
  const q = query.trim();
  if (!q) return false;
  // A leading house number means this is an address, not an intersection.
  if (/^\d/.test(q)) return false;
  const m = q.match(/^(.+?)\s+(?:&|and|\+|\/|at)\s+(.+)$/i);
  if (!m) return false;
  const left = m[1]!.trim();
  const right = m[2]!.trim();
  return left.length >= 2 && right.length >= 2;
}

/**
 * The single branch point of the SEARCH surface.
 *
 * SERVER VALUE WINS. If the response already names one of the five ruled types, that is the
 * answer and nothing below runs. Everything after that line is the TODO(contract) shim.
 * Dated 2026-11-24 (task-450 Q19; prior text kept): the shim is deleted; without a usable `resolution` the outcome is no_match, or intersection
 * for an intersection-shaped query (the server has no intersection parsing).
 */
export function deriveMatchType(
  query: string,
  data: ConsumerParcelLookupResult | undefined,
): ParcelSearchOutcome {
  const trimmed = query.trim();
  if (!trimmed) return 'idle';

  // The Toronto-only rule decides BEFORE the network does, and gets its own outcome rather than
  // being folded into `no_match` — "we do not cover that city" and "we could not find that address"
  // are different things to be told, and the caller must not send the query at all.
  if (isOutsideToronto(trimmed)) return 'outside_toronto';

  if (!data) return 'idle';

  // 0. MF-53: the server's outcome name wins. Only its no_match defers to the query shape (intersection).
  // A server `unique` without a match (never sent today) is not trusted: it falls through to the derivation below (OUTPUT panel RG-1).
  if (data.resolution !== undefined && !(data.resolution === 'unique' && !data.match)) {
    if (data.resolution === 'no_match') return isIntersectionQuery(trimmed) ? 'intersection' : 'no_match';
    return data.resolution;
  }

  // task-450 Q19: no usable resolution is the server's no_match. Never `unlinked` or a count-derived guess: that would be the silent fallback
  // the ruling forbids.
  return isIntersectionQuery(trimmed) ? 'intersection' : 'no_match';
}

/**
 * task-450 SEARCHFIX.2 (2a, phone side; RR-0443 c): does the typed text carry a house number? True when the text before the first comma holds a
 * digit. It copies the server's comma cut (src/lib/admin/parcel-lookup.ts) but not its first-word digit test: any digit counts, so
 * "Unit 4, 123 Yonge St" is numbered. Known differences fail open to the behaviour before task-450 (no refine line, never a hidden list):
 * "Highway 27", a bare "Unit 4" and a trailing unit ("King St W Apt 4") count as numbered.
 */
export function hasHouseNumber(query: string): boolean {
  return /\d/.test(query.split(',')[0] ?? '');
}

/** True when the candidate list hit the contract cap and the user should be asked to narrow. */
export function isOverCandidateCap(candidates: readonly ParcelCandidate[], cap: number): boolean {
  return candidates.length >= cap;
}

/**
 * Where each outcome navigates in the app. Returning `null` means "render in place, do not navigate".
 * MF-44: the body moved verbatim to parcelSearchCore.ts (shared with the web SEARCH binding); the app's base is `/(app)/parcel-tool`.
 */
export function parcelSearchRoute(
  outcome: ParcelSearchOutcome,
  args: { parcelId?: string | null; query: string; addr?: string | null },
): string | null {
  const path = parcelSearchPath(outcome, args, '/(app)/parcel-tool');
  // task-480 commit 4 (item 11; RR-0532 W2 A): a lot route carries the address as typed or tapped (addr), so the report bar title shows it; the map routes
  // and parcelSearchCore.ts (the web's routes) do not move.
  return outcome === 'unique' && path !== null ? `${path}${addrParam(args.addr, true)}` : path;
}

/**
 * Which tab of the S-004 shelf the current route belongs to.
 *
 * Derived from the ROUTE, never from local state (operator ruling 2026-09-16 (c)), so a deep link
 * straight into a lot lights the right tab. The detail and disambiguation screens are part of the
 * Lookup flow and keep Lookup lit rather than dropping the highlight.
 *
 * Tolerant of the group segment: expo-router's `usePathname` strips `(app)`, but a raw href that
 * still carries it resolves the same way.
 */
export const PARCEL_TABS = ['lookup', 'tracked', 'account'] as const;
export type ParcelTab = (typeof PARCEL_TABS)[number];

/** The shelf's visible labels. */
export const PARCEL_TAB_LABEL: Record<ParcelTab, string> = {
  lookup: 'Lookup',
  tracked: 'Tracked Lots',
  account: 'Account',
};

/**
 * Where each tab navigates. Kept beside `activeParcelTab` on purpose: the two are a round trip —
 * pushing a tab's href must light that same tab — and a test pins exactly that, so the shelf's
 * links and the highlight cannot drift apart.
 */
export const PARCEL_TAB_ROUTE: Record<ParcelTab, string> = {
  lookup: '/(app)/parcel-tool',
  tracked: '/(app)/parcel-tool/tracked',
  account: '/(app)/parcel-tool/account',
};

export function activeParcelTab(pathname: string): ParcelTab {
  const segments = pathname.split('/').filter((s) => s && !s.startsWith('('));
  const i = segments.indexOf('parcel-tool');
  const child = i === -1 ? segments[0] : segments[i + 1];
  if (child === 'tracked') return 'tracked';
  // task-271 M7: the Delete account page is under the Account tab.
  if (child === 'account' || child === 'delete-account') return 'account';
  // index, [parcelId] and disambiguate are all the Lookup flow.
  return 'lookup';
}

// MF-44: AddressSegment and diffCandidateAddress moved verbatim to parcelSearchCore.ts (shared with the web SEARCH binding); re-exported here.
export { diffCandidateAddress, type AddressSegment } from './parcelSearchCore';

// ── MF-35: the search page's declared client derivations (programme D-7 "binding config, no server endpoint"; plan v2 §2.1) ──────────────
// Pure helpers the screen feeds and the binding (mobile/src/components/surfaces/SearchBinding.tsx) reads. They carry the legacy rules of
// mobile/app/(app)/parcel-tool/index.tsx verbatim (the must-survive list of ~/Buildo-scratch/mcfrontend/MF-35/plan.v2.md §4, rows 11-17):
// the Toronto check before the network, the error classes, `deriveMatchType(debounced, error ? undefined : data)`, the 10-cap after the
// slice with the refine line at >= the cap, the miss only when not fetching and no error, the prompt only below the minimum and with no error.
// Dated 2026-11-24 (task-450 SEARCHFIX.2; prior text kept): the miss shows with no error whether or not a re-fetch runs (V4), the refine line also
// shows for a candidate list typed with no house number (2a, ruled B), and a retry-after of 0 is one message (L3, MF35-DF1 closed).

/** Row 11: the hook gets '' for an out-of-Toronto query, so a refusal costs nothing against the 60/min bucket. */
export function searchQueryArg(debounced: string): string {
  return isOutsideToronto(debounced) ? '' : debounced;
}

export type ParcelSearchErrorClass = {
  /** The 429 line shows whenever the error is a RateLimitError (`retryAfter != null`), including 0 seconds. */
  rateLimited: boolean;
  retryAfterSeconds: number | null;
  /** 403: the entitlement refusal, never the miss copy. */
  entitlement: boolean;
  /** Everything else. MF35-DF1 closed (task-450 L3; prior text kept: "and a RateLimitError(0) too (legacy `!retryAfter`; DEFECT MF35-DF1, pinned, not fixed)"). */
  unexpected: boolean;
  /** The parse failure: its own text, no Retry. */
  schemaDrift: boolean;
};

/** Row 12: one visible block per failure class. `schemaDrift` is `error instanceof ParcelLookupSchemaError`, decided by the caller. */
export function classifyParcelSearchError(error: unknown, schemaDrift: boolean): ParcelSearchErrorClass {
  const retryAfterSeconds = error instanceof RateLimitError ? error.retryAfterSeconds : null;
  const entitlement = error instanceof ApiError && error.status === 403;
  const unexpected = error != null && retryAfterSeconds == null && !entitlement;
  return { rateLimited: retryAfterSeconds != null, retryAfterSeconds, entitlement, unexpected, schemaDrift: unexpected && schemaDrift };
}

/** task-465 (McFixV2.1; RR-0483, RR-0487): one row of the drop-down under the box: the address, and the page a tap on it opens. */
export type SearchRow = { parcelId: string; address: string; route: string };

export type SearchSituation = {
  /** The raw field text (shown at once); everything else reads the debounced query. */
  input: string;
  query: string;
  outcome: ParcelSearchOutcome;
  isFetching: boolean;
  errors: ParcelSearchErrorClass;
  /** Capped at the limit, after the slice. */
  candidates: ParcelCandidate[];
  /** Show the refine line: the list hit the cap, or (task-450, ruled B) a candidate list for a query with no house number; the list stays. */
  overCap: boolean;
  showMiss: boolean;
  /** On-device recent searches, newest first (P35-D16 a). */
  recent: string[];
  /** task-465 (RR-0483): the text the user ran with Enter (or a chip tap), else null. Prior field (kept as text): selectedParcelId, the checked
   *  address card of P35-D17 a; the radio cards and SELECT are gone on the phone (RR-0487), so the field left the situation. */
  submitted: string | null;
  /** task-465: the drop-down rows (text_candidates capped; unique gives its match; multi_parcel its first address with the map route). */
  rows: SearchRow[];
  /** task-465: the one line under the rows: 'several' (more than one match, after Enter), 'refine' (the cap, or a street with no number), or none. */
  hint: 'several' | 'refine' | null;
  /** task-465: the outside-Toronto line in the drop-down, after Enter only (RR-0483; finding 32). Prior field (kept as text): showPrompt, the
   *  "Type at least N characters" line, dropped by RR-0495: a too-short Enter shows the miss line instead. */
  showOutside: boolean;
  /** task-465: the recent-search chips show at rest only (an empty box; mock state 1). */
  showChips: boolean;
  /** task-465 O7: the reports-left line hides while the drop-down is open (mock states 2 to 5). */
  showCount: boolean;
  /** Where the outcome navigates (unique, map kinds), else null: the screen's effect pushes it. task-465: only for a submitted query whose fetch has settled. */
  route: string | null;
  /** SRCH.A6 (task-320): the served count fields the reports-left line binds; absent or null (loading, read failed, no plan) draws no line. */
  entitlement?: EntitlementLine | null;
};

/**
 * The situation of one render, from the hook's values (rows 14, 16; the truth table in parcelSearchMatch.test.ts).
 *
 * Dated 2026-11-25 (task-465 McFixV2.1; RR-0483 MORNING-DECISIONS.md:2523 "your typed search does not execute until you press enter or select an
 * address. And if you press enter with an incomplete address - you get the error"; RR-0485 :2533 "they need to press enter"; RR-0487 :2543 "465 Mock
 * approved"; prior text kept): the match-type ruling of 2026-09-16 above ("unique -> navigate straight to the lot") is replaced in part. Nothing opens
 * while typing: unique and the map kinds (multi_parcel, unlinked, intersection) open only on Enter (`submitted`) or a tap on a row. While typing the
 * rows drop under the box; the miss, the prompt and the outside-Toronto line show only after Enter. The rows hide as soon as the box no longer starts
 * with the text they were found for (the first delete clears the list).
 */
export function buildSearchSituation(args: {
  input: string;
  debounced: string;
  /** task-465: the text run with Enter or a chip tap, else null; it wins over the debounced text. */
  submitted: string | null;
  data: ConsumerParcelLookupResult | undefined;
  error: unknown;
  isFetching: boolean;
  schemaDrift: boolean;
  recent: readonly string[];
  cap: number;
  minQueryLen: number;
  /** SRCH.A6: the entitlement read's data, undefined while loading or after a failed read. */
  entitlement?: EntitlementLine | null;
}): SearchSituation {
  const { data, error, isFetching, submitted } = args;
  const query = submitted ?? args.debounced;
  const outcome = deriveMatchType(query, error ? undefined : data);
  const candidates = outcome === 'text_candidates' && data ? data.candidates.slice(0, args.cap) : [];
  // task-450 (2a, RR-0443 c; QUESTIONS-RULED.md Q8.1 B): a candidate list for a query with no house number also asks for one; the rows are kept.
  const noNumber = outcome === 'text_candidates' && !hasHouseNumber(query);
  const overCap = noNumber || isOverCandidateCap(candidates, args.cap);
  const ran = submitted !== null;
  // task-465 (mock "The list clears on the first delete"): the rows belong to `query`; once the box no longer starts with it they hide.
  const current = args.input.trim().toLowerCase().startsWith(query.trim().toLowerCase());
  // task-480 commit 5 (item 8; RR-0516 "3 on enter and when the city is typed"; RR-0651 item 5): the box reads outside Toronto now (a listed city after a
  // comma, or a non-M postal code; isOutsideToronto): the line shows while typing, before the debounce, and the rows are hidden.
  const outsideNow = isOutsideToronto(args.input);
  // task-480 commit 4 (item 11): a row's route carries that row's address (what was tapped).
  const lot = (parcelId: string, addr: string): string => parcelSearchRoute('unique', { parcelId, query, addr }) ?? '';
  const first = data?.candidates[0];
  const rows: SearchRow[] = !current || outsideNow
    ? []
    : outcome === 'text_candidates'
      ? candidates.map((c) => ({ parcelId: c.parcelId, address: c.address, route: lot(c.parcelId, c.address) }))
      : outcome === 'unique' && data?.match
        ? [{ parcelId: data.match.parcelId, address: data.match.address, route: lot(data.match.parcelId, data.match.address) }]
        : outcome === 'multi_parcel' && first
          ? [{ parcelId: first.parcelId, address: first.address, route: parcelSearchRoute('multi_parcel', { query }) ?? '' }]
          : [];
  // O4 (QUESTIONS-RULED.md; RR-0483 "you get the error", RR-0443 c "select from the available addresses that are close"): one close row after Enter
  // shows the miss line above it. RR-0495 (O14, second addendum): a non-blank Enter shorter than min_query_len shows the miss line too (nothing is sent).
  const short = query.trim().length < args.minQueryLen && outcome !== 'outside_toronto';
  const showMiss = ran && error == null && (short || outcome === 'no_match' || (outcome === 'text_candidates' && rows.length === 1));
  const showOutside = (ran && outcome === 'outside_toronto') || outsideNow;
  // The refine line keeps its task-450 timing (ruled B, kept: it shows with the rows while typing too); the several-matches line shows after Enter only.
  const hint = outcome !== 'text_candidates' || rows.length === 0 ? null : overCap ? 'refine' : ran && rows.length > 1 ? 'several' : null;
  const dropOpen = rows.length > 0 || showMiss || showOutside || hint !== null;
  return {
    input: args.input,
    query,
    outcome,
    isFetching,
    errors: classifyParcelSearchError(error, args.schemaDrift),
    candidates,
    overCap,
    // task-450 V4 (Spec 99 §6.5 :527-530): a settled miss keeps its line on a re-fetch; isFetching is not a render gate here.
    showMiss,
    recent: [...args.recent],
    submitted,
    rows,
    hint,
    showOutside,
    showChips: args.input.trim() === '',
    showCount: !dropOpen,
    // task-480 commit 4 (item 11): Enter (and a recent chip, which re-runs its text) carries the typed text as addr.
    route: ran && !isFetching ? parcelSearchRoute(outcome, { parcelId: data?.match?.parcelId ?? null, query, addr: query }) : null,
    // Only when a read answered: the key is left off otherwise so every other situation is unchanged.
    ...(args.entitlement ? { entitlement: { reportsLeft: args.entitlement.reportsLeft, reportsLimit: args.entitlement.reportsLimit, resetsOnDisplay: args.entitlement.resetsOnDisplay } } : {}),
  };
}

// ── task-452 SEARCHFIX.4 (RR-0443, RR-0444 2b, RR-0454 item 3, RR-0455): the wall a refused lookup shows ──────────────────────────────────────────
/** The wall states (S-096 mobile_parcel_wall): the report limit, the reactivate screen and (round 2, RR-0468) the error state of a failed read. task-357 adds no_plan. */
export type WallKind = 'limit' | 'reactivate' | 'error';
/** What the wall reads from the entitlement read (useParcelEntitlement, the one query key the search page also reads). */
export type WallRead = {
  data: Pick<ParcelToolEntitlement, 'status' | 'reportsLimit' | 'resetsOnDisplay'> | null | undefined;
  isFetching: boolean;
  isError: boolean;
};

/**
 * Which wall a lookup error shows. 'wait' while the read is pending (fetching with no data and not failed; a disabled read, no token, is not pending).
 * A ReportLimitError shows 'limit' once the read answered a count and a date (the read's, RR-0310; the 403's own values are never drawn). A
 * SubscriptionRequiredError shows 'reactivate' only for an expired subscription. A failed read of either class shows 'error', before any data is looked
 * at (round 2, dated 2026-11-24; RR-0468, Spec 128 rule 12; prior text: a failed read kept today's notice). Anything else, or a read without the
 * fields: null (today's notice). Status null (no plan) is null until task-357 adds its no_plan branch.
 */
export function searchWall(error: unknown, read: WallRead): WallKind | 'wait' | null {
  const limit = error instanceof ReportLimitError;
  if (!limit && !(error instanceof SubscriptionRequiredError)) return null;
  if (read.isError) return 'error';
  if (read.data == null) return read.isFetching && read.data === undefined ? 'wait' : null;
  if (limit) return typeof read.data.reportsLimit === 'number' && typeof read.data.resetsOnDisplay === 'string' && read.data.resetsOnDisplay !== '' ? 'limit' : null;
  return read.data.status === 'expired' ? 'reactivate' : null;
}
