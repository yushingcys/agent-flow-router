import { z } from "zod";

/** GET /facebook/search-pages query (https://litescrape.com/docs/facebook-search-pages, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookSearchPagesQuery = z.object({
    query: z.string().min(1).max(200).regex(/^\S(?:.*\S)?$/).describe(
        "Page name or phrase to look up.",
    ),
    limit: z.number().int().min(1).max(15).describe(
        "Maximum Page suggestions per response; fewer may be available. Default 15.",
    ).optional(),
    country: z.string().regex(/^[A-Z]{2}$/).describe(
        "Two-letter country preference for Page suggestions, such as US, GB or CA. Does not restrict a Page's location. Default 'US'.",
    ).optional(),
    ad_type: z.enum(["ALL", "POLITICAL_AND_ISSUE_ADS"]).describe(
        "Ad category for Page suggestions: all ads or political and issue ads. Default 'ALL'.",
    ).optional(),
}).strict();
