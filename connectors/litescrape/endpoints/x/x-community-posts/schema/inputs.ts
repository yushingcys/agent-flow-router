import { z } from "zod";

/** GET /x/community-posts query (https://litescrape.com/docs/x-community-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zXCommunityPostsQuery = z.object({
    community_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric X community ID.",
    ).optional(),
    url: z.string().describe("Public X or Twitter community URL.").optional(),
    sort: z.enum(["top", "latest"]).describe(
        "Top keeps X's ranked public preview. Latest sorts only those preview posts by creation time. The community's separate Latest feed is unavailable. Default 'top'.",
    ).optional(),
}).strict();
