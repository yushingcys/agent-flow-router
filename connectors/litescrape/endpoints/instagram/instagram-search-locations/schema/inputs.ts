import { z } from "zod";

/** GET /instagram/search-locations query (https://litescrape.com/docs/instagram-search-locations, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchLocationsQuery = z.object({
    area: z.string().regex(/^(?:[A-Z]{2}|c[1-9][0-9]{0,18})$/).describe(
        "Enter a two-letter uppercase country code such as GB, or a city ID such as c2872462. A country returns cities. Use a returned city ID to find places, then use a place ID with Instagram Location.",
    ),
    q: z.string().min(1).max(100).describe(
        "Match part of a name on the selected page, ignoring spaces and capitalization. Leave blank to list the whole page. A page with no matches can still have a next page.",
    ).optional(),
    page: z.number().int().min(1).max(5).describe(
        "Choose a directory page. Default 1.",
    ).optional(),
}).strict();
