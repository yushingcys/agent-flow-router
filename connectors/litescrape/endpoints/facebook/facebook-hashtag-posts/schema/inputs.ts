import { z } from "zod";

/** GET /facebook/hashtag-posts query (https://litescrape.com/docs/facebook-hashtag-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookHashtagPostsQuery = z.object({
    tag: z.string().regex(/^#?[A-Za-z0-9_]{1,100}$/).describe(
        "Hashtag made of letters, digits or underscores, with an optional leading #.",
    ),
    limit: z.number().int().min(1).max(20).describe(
        "Maximum posts per response; fewer may be available. Default 20.",
    ).optional(),
    continuation_token: z.string().min(1).max(32768).describe(
        "pagination.continuation_token from the preceding response, sent with the same hashtag. limit may change between pages. Tokens can expire.",
    ).optional(),
}).strict();
