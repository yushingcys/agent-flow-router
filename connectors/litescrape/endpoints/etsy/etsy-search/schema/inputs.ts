import { z } from "zod";

/** GET /etsy/search query (https://litescrape.com/docs/etsy-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zEtsySearchQuery = z.object({
    query: z.string().min(1).max(500).describe(
        "Product keywords to search for.",
    ),
    page: z.number().int().min(1).max(100).describe(
        "One-based result page. Default 1.",
    ).optional(),
    min_price: z.number().min(0).max(1000000000).describe(
        "Lowest price to include, in the store's currency.",
    ).optional(),
    max_price: z.number().min(0).max(1000000000).describe(
        "Highest price to include, in the store's currency.",
    ).optional(),
    sort: z.enum(["relevance", "newest", "price_low", "price_high"]).describe(
        "Ask Etsy to rank listings by relevance, listing date, or price.",
    ).optional(),
}).strict();
