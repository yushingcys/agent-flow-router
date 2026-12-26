import { z } from "zod";

/** GET /facebook/page-posts query (https://litescrape.com/docs/facebook-page-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookPagePostsQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/).describe(
        "Public page handle without a URL, such as NASA.",
    ),
}).strict();
