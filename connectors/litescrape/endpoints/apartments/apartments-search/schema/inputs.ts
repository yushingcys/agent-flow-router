import { z } from "zod";

/** GET /apartments/search query (https://litescrape.com/docs/apartments-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zApartmentsSearchQuery = z.object({
    url: z.string().max(4096).describe(
        "Apartments.com location search URL, including any price, bedroom, amenity or page filters. Alpha: availability may vary by location or property. Use the site URL to set filters or select a page. Follow pagination.next when present. Prices may be a rental range; per-bedroom rents and total monthly prices appear when listed.",
    ),
}).strict();
