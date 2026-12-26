import { z } from "zod";

/** GET /facebook/search-profiles query (https://litescrape.com/docs/facebook-search-profiles, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookSearchProfilesQuery = z.object({
    query: z.string().min(1).max(200).regex(/^\S(?:.*\S)?$/).describe(
        "Name to search for.",
    ),
    limit: z.number().int().min(1).max(12).describe(
        "Maximum profiles per response; fewer may be available. Default 12.",
    ).optional(),
}).strict();
