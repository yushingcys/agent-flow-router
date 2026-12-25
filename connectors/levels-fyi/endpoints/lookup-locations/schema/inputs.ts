import { z } from "zod";
import { zLookupQuery } from "../../../schema/common.ts";

/** GET /v1/api/lookup/locations query. */
export const zLookupLocationsQuery = zLookupQuery.extend({
    type: z.enum(["country", "dma", "state"]).describe(
        "Only countries, metro areas (dma) or US states.",
    ).optional(),
});
