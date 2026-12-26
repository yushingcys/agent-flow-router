import { z } from "zod";
import { zFareFilters, zIata } from "../../../schema/common.ts";

/** POST /v1/find_destination */
export const zBody = z.strictObject({
    origins: z.array(zIata).min(1).describe(
        'Departure city or airport codes, like ["PAR"].',
    ),
    destinations: z.array(zIata).min(1).describe(
        "Only these places. Omit to search everywhere.",
    ).optional(),
    ...zFareFilters,
    direct_only: z.boolean().describe("Only non-stop flights.").optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Destinations (default 20, max 100).",
    ).optional(),
    flights_per_destination: z.number().int().min(1).max(10).describe(
        "Itineraries per destination (default 1, max 10).",
    ).optional(),
    offset: z.number().int().min(0).describe("Rows to skip (default 0).")
        .optional(),
});
