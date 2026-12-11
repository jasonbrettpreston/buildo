// 🔗 SPEC LINK: docs/specs/03-mobile/75_lead_feed_implementation_guide.md §4.4 + §4.5
//
// Pure unit tests for the Phase 3-iii format helpers. Each helper is the
// security/sanitization boundary between dirty source data (CKAN, WSIB)
// and the DOM, so the unhappy paths matter as much as the happy paths.

import { describe, expect, it } from 'vitest';
import {
  formatAddress,
  formatBuilderInitials,
  formatCostDisplay,
  formatDistance,
  sanitizeTelHref,
  sanitizeWebsite,
} from '@/features/leads/lib/format';
import { bylawValueText, formatCardValue, monthYear, slopeParts } from '@/lib/report-projection/format';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { M_TO_FT } from '@/lib/parcels/geometry';
import { SQFT_PER_M2 } from '@/lib/report-projection/project';

describe('formatDistance', () => {
  it('formats sub-1km distances in meters, rounded', () => {
    expect(formatDistance(0)).toBe('0m');
    expect(formatDistance(347)).toBe('347m');
    expect(formatDistance(347.6)).toBe('348m');
    expect(formatDistance(999)).toBe('999m');
  });

  it('formats >=1km distances in km with one decimal', () => {
    expect(formatDistance(1000)).toBe('1.0km');
    expect(formatDistance(1234)).toBe('1.2km');
    expect(formatDistance(12_345)).toBe('12.3km');
  });

  it('returns null for null/undefined/non-finite/negative input', () => {
    expect(formatDistance(null)).toBeNull();
    expect(formatDistance(undefined)).toBeNull();
    expect(formatDistance(Number.NaN)).toBeNull();
    expect(formatDistance(Number.POSITIVE_INFINITY)).toBeNull();
    expect(formatDistance(-100)).toBeNull();
  });
});

describe('formatAddress', () => {
  it('composes street_num + street_name', () => {
    expect(formatAddress('123', 'King St')).toBe('123 King St');
  });

  it('returns the non-null one alone if only one is present', () => {
    expect(formatAddress('123', null)).toBe('123');
    expect(formatAddress(null, 'King St')).toBe('King St');
  });

  it('returns null when both are null or whitespace', () => {
    expect(formatAddress(null, null)).toBeNull();
    expect(formatAddress('', '')).toBeNull();
    expect(formatAddress('   ', '   ')).toBeNull();
  });

  it('trims surrounding whitespace', () => {
    expect(formatAddress('  123 ', '  King St ')).toBe('123 King St');
  });
});

describe('formatCostDisplay', () => {
  it('formats >= $1M with one decimal', () => {
    expect(formatCostDisplay(2_500_000, 'mega')).toBe('$2.5M');
    expect(formatCostDisplay(1_000_000, 'mega')).toBe('$1.0M');
  });

  it('formats >= $1K floored to thousands (avoids $1000K glitch at M boundary)', () => {
    expect(formatCostDisplay(750_000, 'large')).toBe('$750K');
    // Phase 3-holistic WF3 Phase F: floor, not round. 125_500 → 125,
    // not 126. Prevents the 999_500 → $1000K nonsense at the M edge.
    expect(formatCostDisplay(125_500, 'medium')).toBe('$125K');
    expect(formatCostDisplay(999_500, 'major')).toBe('$999K');
    expect(formatCostDisplay(999_999, 'major')).toBe('$999K');
    expect(formatCostDisplay(1_000_000, 'mega')).toBe('$1.0M');
  });

  it('formats < $1K as raw dollars', () => {
    expect(formatCostDisplay(950, 'small')).toBe('$950');
  });

  it('falls back to humanized tier label when estimated_cost is null', () => {
    expect(formatCostDisplay(null, 'small')).toBe('Small project');
    expect(formatCostDisplay(null, 'medium')).toBe('Medium project');
    expect(formatCostDisplay(null, 'large')).toBe('Large project');
    expect(formatCostDisplay(null, 'major')).toBe('Major project');
    expect(formatCostDisplay(null, 'mega')).toBe('Mega project');
  });

  it('returns null when both are null', () => {
    expect(formatCostDisplay(null, null)).toBeNull();
  });

  it('falls back to tier label when estimated_cost is non-finite or zero', () => {
    expect(formatCostDisplay(0, 'medium')).toBe('Medium project');
    expect(formatCostDisplay(Number.NaN, 'large')).toBe('Large project');
    expect(formatCostDisplay(-100, 'small')).toBe('Small project');
  });

  it('returns null when estimated_cost is invalid AND tier is null', () => {
    expect(formatCostDisplay(0, null)).toBeNull();
    expect(formatCostDisplay(Number.NaN, null)).toBeNull();
  });
});

describe('formatBuilderInitials', () => {
  it('returns first letters of first two words, uppercased', () => {
    expect(formatBuilderInitials('ACME CONSTRUCTION')).toBe('AC');
    expect(formatBuilderInitials('Plumbing Plus Inc')).toBe('PP');
    expect(formatBuilderInitials('plumbing plus')).toBe('PP');
  });

  it('returns single letter for single-word names', () => {
    expect(formatBuilderInitials('Plumbing')).toBe('P');
  });

  it('handles unicode names without crashing', () => {
    expect(formatBuilderInitials('Müller Builders')).toBe('MB');
    expect(formatBuilderInitials('Müller')).toBe('M');
  });

  it('returns "?" for empty / whitespace-only / null / undefined', () => {
    expect(formatBuilderInitials('')).toBe('?');
    expect(formatBuilderInitials('   ')).toBe('?');
    expect(formatBuilderInitials(null)).toBe('?');
    expect(formatBuilderInitials(undefined)).toBe('?');
  });

  it('collapses runs of whitespace between words', () => {
    expect(formatBuilderInitials('ACME    CONSTRUCTION')).toBe('AC');
  });
});

describe('sanitizeWebsite', () => {
  it('accepts http and https URLs', () => {
    expect(sanitizeWebsite('http://acme.example')).toBe('http://acme.example/');
    expect(sanitizeWebsite('https://acme.example/path')).toBe(
      'https://acme.example/path',
    );
  });

  it('REJECTS javascript: URLs (XSS guard)', () => {
    expect(sanitizeWebsite('javascript:alert(1)')).toBeNull();
    expect(sanitizeWebsite('  javascript:alert(1)  ')).toBeNull();
  });

  it('REJECTS data: URLs', () => {
    expect(sanitizeWebsite('data:text/html,<script>alert(1)</script>')).toBeNull();
  });

  it('REJECTS file: URLs', () => {
    expect(sanitizeWebsite('file:///etc/passwd')).toBeNull();
  });

  it('REJECTS mailto: URLs', () => {
    expect(sanitizeWebsite('mailto:foo@bar.example')).toBeNull();
  });

  it('REJECTS unparseable strings', () => {
    expect(sanitizeWebsite('not a url')).toBeNull();
    expect(sanitizeWebsite('//acme.example')).toBeNull(); // bare protocol-relative
  });

  it('returns null for empty / whitespace / null / undefined', () => {
    expect(sanitizeWebsite('')).toBeNull();
    expect(sanitizeWebsite('   ')).toBeNull();
    expect(sanitizeWebsite(null)).toBeNull();
    expect(sanitizeWebsite(undefined)).toBeNull();
  });
});

describe('sanitizeTelHref', () => {
  it('strips parens, spaces, and dashes from a North American number', () => {
    expect(sanitizeTelHref('(416) 555-1234')).toBe('4165551234');
  });

  it('strips extensions BEFORE digit pass (Gemini 2026-04-09 — was concatenating ext digits into the number)', () => {
    // Common extension markers — anything after them is dropped, NOT
    // concatenated into the number. tel: URI has no portable
    // extension syntax so the extension is unrecoverable; better to
    // dial the main line than a junk concatenation.
    expect(sanitizeTelHref('+1 416 555-1234 x99')).toBe('+14165551234');
    expect(sanitizeTelHref('(416) 555-1234 ext 99')).toBe('4165551234');
    expect(sanitizeTelHref('(416) 555-1234 ext. 99')).toBe('4165551234');
    expect(sanitizeTelHref('416-555-1234 #99')).toBe('4165551234');
    expect(sanitizeTelHref('416-555-1234, 99')).toBe('4165551234');
  });

  it('preserves a leading + on international numbers without extensions', () => {
    expect(sanitizeTelHref('+44 20 7946 0958')).toBe('+442079460958');
  });

  it('returns null for vanity numbers that strip below the 10-digit floor', () => {
    // Letter-stripping is intentional, but the 10-digit floor (spec §9)
    // catches the post-strip remnants — "555-CALL-NOW" → "555" → null
    // (3 digits, below floor) → Call button disabled. Better than
    // dialing "555".
    expect(sanitizeTelHref('555-CALL-NOW')).toBeNull();
  });

  it('returns null for all-letter input', () => {
    expect(sanitizeTelHref('CALL US')).toBeNull();
  });

  it('returns null for digit strings below the 10-digit floor (spec §9)', () => {
    expect(sanitizeTelHref('555-1234')).toBeNull(); // 7 digits, too short
    expect(sanitizeTelHref('123456789')).toBeNull(); // 9 digits, too short
  });

  it('clamps overflows to E.164 max (15 digits, spec §9)', () => {
    // A corrupted WSIB row with 19 digits gets clamped to 15. The
    // result is still rendered (not nulled) because it's within the
    // valid window post-clamp.
    expect(sanitizeTelHref('1234567890123456789')).toBe('123456789012345');
  });

  it('returns null for empty / null / undefined', () => {
    expect(sanitizeTelHref('')).toBeNull();
    expect(sanitizeTelHref(null)).toBeNull();
    expect(sanitizeTelHref(undefined)).toBeNull();
  });
});

// task-519 (MF-122 C1; RR-0705 "we need a standardized approach", RR-0706; docs/specs/02-web-admin/126_maxbld_surface_standard.md item 9 dated note 2026-12-08):
// the neighbours project card forms of src/lib/report-projection/format.ts. Lengths and areas reuse len_ft_m_paren and area_sqft_m2_paren (pinned in their own
// tests); one row per unit family here, and the month and year of a decision date.
describe('task-519 the project card formats (monthYear, formatCardValue)', () => {
  const v = (unit: string, n: number): string | null => formatCardValue(unit, n, SQFT_PER_M2, M_TO_FT);
  it('monthYear: the month and year of an ISO day ("Mar 2026"); not a real day, or not a string, is null', () => {
    expect(monthYear('2026-03-10', formatDateDmyFixed)).toBe('Mar 2026');
    expect(monthYear('2025-09-01', formatDateDmyFixed)).toBe('Sep 2025');
    expect(monthYear('2025-12-31', formatDateDmyFixed)).toBe('Dec 2025');
    for (const bad of ['2026-02-30', '2026-13-01', '10 Mar 2026', '', null, 20260310]) expect(monthYear(bad, formatDateDmyFixed), String(bad)).toBeNull();
  });
  it('one row per unit family: m and cm (the length rule), m2 (the area rule), pct one decimal half-up with no trailing .0, ratio two decimals, whole counts', () => {
    expect(v('m', 10)).toBe('32.8 ft (10.00 m)');
    expect(v('cm', 120)).toBe('3.9 ft (1.20 m)');
    expect(v('cm', 120)).toBe(v('m', 1.2));
    expect(v('m2', 320)).toBe('3,444 sq ft (320 m²)');
    expect([v('pct', 45), v('pct', 52.25), v('pct', 33.34), v('pct', 0)]).toEqual(['45%', '52.3%', '33.3%', '0%']);
    expect([v('ratio', 0.6), v('ratio', 0.756), v('ratio', 1)]).toEqual(['0.60', '0.76', '1.00']);
    expect([v('storeys', 3), v('spaces', 2), v('units', 1200)]).toEqual(['3', '2', '1,200']);
  });
  it('refused: a non-whole storey, space or unit count, a negative or non-finite value, and an unknown unit give null', () => {
    for (const u of ['storeys', 'spaces', 'units']) expect(v(u, 2.5), u).toBeNull();
    for (const n of [-1, Number.NaN, Number.POSITIVE_INFINITY]) expect(v('m', n), String(n)).toBeNull();
    expect(v('sqm', 10)).toBeNull();
  });
});

// task-520 (MF-125 C2; RR-0705 item 1, RR-0706 both units; RR-1070 draft v4 candidate 5 :1821): the value words of the By-laws that apply list (FE-05: the
// server writes them). One case per unit and per word.
describe('bylawValueText (task-520)', () => {
  const W = { no_limit: 'No limit', not_applicable: 'Does not apply', not_evaluated: 'Not yet evaluated', times_lot_area: '{value} × lot area', slope: '{rise} up for {run} across', each: '{value} each' };
  const v = (status: string, value_kind: string | null, value: number | string | null, unit: string, form?: string): string | null => bylawValueText({ status, value_kind, value }, unit, form, W, SQFT_PER_M2, M_TO_FT);
  it('a number in its unit: a length and an area in both units, a percent, a whole count; the forms each, times lot area and slope', () => {
    expect(v('applies', 'number', 7.5, 'm')).toBe('24.6 ft (7.50 m)');
    expect(v('applies', 'number', '10', 'm2')).toBe('108 sq ft (10 m²)');
    expect(v('applies', 'number', 70, 'pct')).toBe('70%');
    expect(v('applies', 'number', 3, 'units')).toBe('3');
    expect(v('applies', 'number', 0.9, 'm', 'each')).toBe('3.0 ft (0.90 m) each');
    expect(v('applies', 'number', 0.6, 'ratio', 'times_lot_area')).toBe('0.6 × lot area');
    expect(v('applies', 'number', 1, 'ratio', 'times_lot_area')).toBe('1 × lot area');
    expect(v('applies', 'number', 5 / 3, 'ratio', 'slope')).toBe('5 up for 3 across');
    expect(slopeParts(1)).toEqual({ rise: '1', run: '1' });
  });
  it('the words: No limit (unlimited, unregulated), Does not apply, Not yet evaluated; no number, a count not whole or a negative gives null', () => {
    expect([v('applies', 'unlimited', null, 'm'), v('applies', 'unregulated', null, 'pct')]).toEqual(['No limit', 'No limit']);
    expect(v('not_applicable', null, null, 'm')).toBe('Does not apply');
    expect(v('not_evaluated', null, null, 'm')).toBe('Not yet evaluated');
    expect([v('applies', 'number', null, 'm'), v('applies', 'number', 2.5, 'units'), v('applies', 'number', -1, 'm'), v('odd', null, null, 'm')]).toEqual([null, null, null, null]);
  });
});
