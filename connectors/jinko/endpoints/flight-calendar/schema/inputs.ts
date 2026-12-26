import { z } from "zod";
import { zFareFilters, zIata, zLegFilters } from "../../../schema/common.ts";

/** POST /v1/flight_calendar */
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
        "Itineraries (default 20, max 100).",
    ).optional(),
    page_token: z.string().min(1).describe(
        "`next_page_token` from the previous page, with the same request.",
    ).optional(),
});
