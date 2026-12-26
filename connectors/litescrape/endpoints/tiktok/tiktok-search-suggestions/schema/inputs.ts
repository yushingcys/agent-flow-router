import { z } from "zod";

/** GET /tiktok/search-suggestions query (https://litescrape.com/docs/tiktok-search-suggestions, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSearchSuggestionsQuery = z.object({
    query: z.string().min(1).max(500).describe(
        "Search text for TikTok autocomplete suggestions.",
    ),
}).strict();
