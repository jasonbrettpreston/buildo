// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51); docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38
//
// MF-51 (task-269, PLAN-269-v6 S2) · request and response contract of GET, POST and DELETE /api/parcels/tracked (the sibling-route pattern of
// /api/parcels/lot-size/types.ts). The bodies are .strict(): the parcel id only (no jurisdiction, no scenario key, no user id from a client).
// The response is an explicit whitelist: no legacy size column (fe.38, EI-D1) and no key of the admin lineage ever leaves the server.
import { z } from 'zod';

/** parcels.parcel_id is VARCHAR(20) (migration 011). */
const PARCEL_ID_MAX = 20;

export const TrackedLotBodySchema = z.object({ parcel_id: z.string().trim().min(1).max(PARCEL_ID_MAX) }).strict();
export type TrackedLotBody = z.infer<typeof TrackedLotBodySchema>;

export const NearbyCoaSchema = z
  .object({ status: z.enum(['found', 'none', 'not_evaluated']), address: z.string().min(1).nullable(), date: z.string().min(1).nullable() })
  .strict();
export const TrackedLotSchema = z
  .object({
    parcelId: z.string().min(1),
    address: z.string().min(1).nullable(),
    optionId: z.string().min(1).nullable(),
    optionUnits: z.number().int().positive().nullable(),
    maxBuild: z.string().min(1).nullable(),
    maxCoaBuild: z.null(),
    nearbyCoa: NearbyCoaSchema,
  })
  .strict()
  .refine((l) => (l.optionId === null) === (l.maxBuild === null), { message: 'optionId and maxBuild are both null or both set' })
  .refine((l) => l.optionId !== null || l.optionUnits === null, { message: 'optionUnits is null when optionId is null' });
export const TrackedListResponseSchema = z
  .object({ lots: z.array(TrackedLotSchema), count: z.number().int().nonnegative(), jurisdiction: z.string().min(1).nullable() })
  .strict();
export type TrackedListResponse = z.infer<typeof TrackedListResponseSchema>;

export const TrackedWriteResponseSchema = z.object({ parcelId: z.string().min(1), tracked: z.boolean() }).strict();
export type TrackedWriteResponse = z.infer<typeof TrackedWriteResponseSchema>;
