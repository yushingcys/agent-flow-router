import { z } from "zod";
import { zFareFilters, zIata, zLegFilters } from "../../../schema/common.ts";

/** POST /v1/find_dates */
export const zBody = z.strictObject({
    origins: z.array(zIata).min(1).describe(
        'Departure city or airport codes, like ["PAR"].',
    ),
    destinations: z.array(zIata).min(1).describe(
        'Arrival city or airport codes, like ["NYC"].',
    ).optional(),
    ...zFareFilters,
    ...zLegFilters,
    limit: z.number().int().min(1).max(100).describe(
        "Date pairs (default 20, max 100).",
    ).optional(),
    offset: z.number().int().min(0).describe("Rows to skip (default 0).")
        .optional(),
});
