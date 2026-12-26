import { z } from "zod";

/** GET /homes/search query (https://litescrape.com/docs/homes-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zHomesSearchQuery = z.object({
    url: z.string().max(4096).describe(
        "Homes.com location search URL, including sale, rental, price, property-type or page filters. Alpha: availability may vary by location or property. Use the site URL to set filters or select a page. Follow pagination.next when present.",
    ),
}).strict();
