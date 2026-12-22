// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51); docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38
//
// MF-51 (task-269, PLAN-269-v6 S2) · request and response contract of GET, POST and DELETE /api/parcels/tracked (the sibling-route pattern of
// /api/parcels/lot-size/types.ts). The bodies are .strict(): the parcel id only (no jurisdiction, no scenario key, no user id from a client).
// The response is an explicit whitelist: no legacy size column (fe.38, EI-D1) and no key of the admin lineage ever leaves the server.
// MF-106 (task-484 commit 4, fold 9): PATCH, the heart. Its body is its own .strict() TrackedFavouriteBodySchema { parcel_id, favourite } (the option
// id or null; checked against the server's closed list in the route); TrackedLotBodySchema is unchanged. Its 200 body is { parcel_id, favourite }.
// Each listed lot gains `favourite` (optional in the type, so a lot without it still parses; the server always sends it). A row may now carry an
// option id with no size: the caller's favourite with no stored size (fold 8), never any other option.
// Dated 2026-12-09 (task-531 C1; RR-0967, operator, verbatim: "A lot with no favorite is option 1"; the sentence above is kept as history): an option
// id with no size is the favourite or Option 1 (o1, the first option in report order), never any other option. The phone copy
// (mobile/src/hooks/useTrackedLots.ts) widens in the same commit.
// Dated 2026-12-22 (task-569, MF-157, PLAN-569-v3 section 3.3 (a); RR-1268, RR-1286 item 4): the saved concept. The PATCH body gains concept (the media asset
// id of a concept picture, or null; omitted reads as null); its 200 body always sends concept; each listed lot gains concept (optional in the type, null
// whenever favourite is null). The phone copy (mobile/src/hooks/useTrackedLots.ts) changes in the same commit. favouriteBodyFromForm is unchanged: the
// web form never sends concept.
import { z } from 'zod';

/** parcels.parcel_id is VARCHAR(20) (migration 011). */
const PARCEL_ID_MAX = 20;

export const TrackedLotBodySchema = z.object({ parcel_id: z.string().trim().min(1).max(PARCEL_ID_MAX) }).strict();
export type TrackedLotBody = z.infer<typeof TrackedLotBodySchema>;

/** The longest page option id the body accepts (the ids are o1 to o8; the closed list is checked in the route). */
const OPTION_ID_MAX = 16;
export const TrackedFavouriteBodySchema = z
  .object({ parcel_id: z.string().trim().min(1).max(PARCEL_ID_MAX), favourite: z.string().min(1).max(OPTION_ID_MAX).nullable(), concept: z.string().uuid().nullable().optional() })
  .strict();
export type TrackedFavouriteBody = z.infer<typeof TrackedFavouriteBodySchema>;
export const TrackedFavouriteResponseSchema = z.object({ parcel_id: z.string().min(1), favourite: z.string().min(1).nullable(), concept: z.string().uuid().nullable() }).strict();
export type TrackedFavouriteResponse = z.infer<typeof TrackedFavouriteResponseSchema>;

/** task-531 (RR-0967): Option 1's page option id (pageOptionIds()[0]; the phone's TRACKED_OPTION_ONE; pinned equal in parcels-tracked.infra.test.ts T1-O6). */
const OPTION_ONE_ID = 'o1';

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
    favourite: z.string().min(1).nullable().optional(),
    concept: z.string().uuid().nullable().optional(),
  })
  .strict()
  .refine((l) => l.maxBuild === null || l.optionId !== null, { message: 'maxBuild is null when optionId is null' })
  .refine((l) => l.optionId === null || l.maxBuild !== null || l.optionId === l.favourite || l.optionId === OPTION_ONE_ID, { message: 'an option with no size is the favourite or Option 1 only' })
  .refine((l) => l.optionId !== null || l.optionUnits === null, { message: 'optionUnits is null when optionId is null' })
  .refine((l) => (l.concept ?? null) === null || (l.favourite ?? null) !== null, { message: 'concept is null when favourite is null' });
export const TrackedListResponseSchema = z
  .object({ lots: z.array(TrackedLotSchema), count: z.number().int().nonnegative(), jurisdiction: z.string().min(1).nullable() })
  .strict();
export type TrackedListResponse = z.infer<typeof TrackedListResponseSchema>;

export const TrackedWriteResponseSchema = z.object({ parcelId: z.string().min(1), tracked: z.boolean() }).strict();
export type TrackedWriteResponse = z.infer<typeof TrackedWriteResponseSchema>;
/** task-489 (fe.63 "or null to clear"; task-484 review round 2 out-code-review-p6#1): the heart form's favourite to the PATCH body; only '' clears (null), a missing or non-string value is refused. */
export const favouriteBodyFromForm = (parcelId: string, value: unknown) => TrackedFavouriteBodySchema.safeParse({ parcel_id: parcelId, favourite: value === '' ? null : (value ?? undefined) });
