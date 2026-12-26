import { z } from "zod";

/** GET /instagram/posts query (https://litescrape.com/docs/instagram-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramPostsQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_.]{1,30}$/).describe(
        "Instagram username without @.",
    ),
    trim: z.boolean().describe(
        "Return a compact profile containing public identity and counts. Default false.",
    ).optional(),
    next_max_id: z.string().min(1).max(8192).describe(
        "next_max_id from the previous page.",
    ).optional(),
    num: z.number().int().min(1).max(50).describe(
        "Maximum number of posts to return. Default 12.",
    ).optional(),
}).strict();
