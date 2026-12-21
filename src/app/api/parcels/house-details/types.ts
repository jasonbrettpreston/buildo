// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields: form -> input contract -> stored, shared)
//
// MF-143 (task-555, PLAN-555-v4 sections 3.2, 3.3 and 3.6; RR-1222 item 4) · the request and response contract of POST /api/parcels/house-details,
// in the form of the sibling /api/parcels/lot-size/types.ts. ONE zod schema is built from the contract's route_request (z.fromJSONSchema) and two
// field refinements are added, the rules a JSON Schema in MF-42's keyword subset cannot say: at most two decimals on footprint_sqft, and an exact
// half step on storeys (Number.isInteger(storeys / storeys_step), exact for halves in binary floating point). The refinements sit on the fields, not
// on the object, so a field's issue is reported even when another field is faulty too (the order of the answers needs every field's verdict).
// parseHouseDetailsBody runs that one strict parse and sorts its issues by path: an issue whose path does not start at footprint_sqft, basement or
// storeys (an extra key such as lawfully_existing_status, a bad parcel_id, a body that is not an object) is the generic answer and wins; otherwise
// it names the faulty fields. The field codes and their order live in the entry library only.
// This module reads the contract JSON only, never the library (which imports the whole logic-variable seed), so a client form can import it.
import { z } from 'zod';
import CONTRACT from '../../../../../scripts/surfaces/_schema/house-details-entry-contract.json';

type Schema = Parameters<typeof z.fromJSONSchema>[0];
const atMostTwoDecimals = (n: number): boolean => Number.isFinite(n) && Math.abs(n * 100 - Math.round(n * 100)) < 1e-6;
const halfStep = (n: number): boolean => Number.isInteger(n / CONTRACT.storeys_step);

export type HouseDetailsBasement = 'none' | 'unfinished' | 'finished';
export interface HouseDetailsEntryRequest { parcel_id: string; footprint_sqft: number; storeys: number; basement: HouseDetailsBasement }
/** The three entered fields, the keys a field answer can name. */
export type HouseDetailsField = 'footprint_sqft' | 'storeys' | 'basement';
const FIELDS: readonly HouseDetailsField[] = ['footprint_sqft', 'storeys', 'basement'];

const base = z.fromJSONSchema(CONTRACT.route_request as unknown as Schema) as unknown as z.ZodObject<Record<string, z.ZodType>>;
const footprint = base.shape.footprint_sqft as z.ZodType<number>;
const storeys = base.shape.storeys as z.ZodType<number>;
export const HouseDetailsRequestSchema = base.extend({
  footprint_sqft: footprint.refine(atMostTwoDecimals, { message: 'footprint_sqft must be a number with at most 2 decimals' }),
  storeys: storeys.refine(halfStep, { message: 'storeys must be in exact half steps' }),
}) as unknown as z.ZodType<HouseDetailsEntryRequest>;

export type ParsedHouseDetailsBody =
  | { ok: true; body: HouseDetailsEntryRequest }
  | { ok: false; generic: true; zod: z.ZodError }
  | { ok: false; generic: false; fields: ReadonlySet<HouseDetailsField>; raw: Record<string, unknown> };

/** ONE strict parse; on failure the issues are sorted by path: any issue outside the three fields is the generic answer. */
export function parseHouseDetailsBody(raw: unknown): ParsedHouseDetailsBody {
  const parsed = HouseDetailsRequestSchema.safeParse(raw);
  if (parsed.success) return { ok: true, body: parsed.data };
  const fields = new Set<HouseDetailsField>();
  for (const issue of parsed.error.issues) {
    const head = issue.path[0];
    if (typeof head !== 'string' || !(FIELDS as readonly string[]).includes(head)) return { ok: false, generic: true, zod: parsed.error };
    fields.add(head as HouseDetailsField);
  }
  return { ok: false, generic: false, fields, raw: raw as Record<string, unknown> };
}

export const HouseDetailsViewSchema = z
  .object({
    footprint_m2: z.number().positive(),
    footprint_display: z.string().min(1),
    storeys: z.number().positive(),
    basement: z.enum(['none', 'unfinished', 'finished']),
    entered_at: z.string().min(1),
    entered_at_display: z.string().min(1),
    source: z.literal('user'),
  })
  .strict();
export const HouseDetailsEntryResponseSchema = z.object({ house_details: HouseDetailsViewSchema }).strict();
export type HouseDetailsEntryResponse = z.infer<typeof HouseDetailsEntryResponseSchema>;
