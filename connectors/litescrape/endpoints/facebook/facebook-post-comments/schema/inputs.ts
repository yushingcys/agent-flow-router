// deno-lint-ignore-file no-control-regex -- the vendor pattern bans control characters
import { z } from "zod";

/** GET /facebook/post-comments query (https://litescrape.com/docs/facebook-post-comments, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookPostCommentsQuery = z.object({
    url: z.string().max(400).regex(
        /^https:\/\/www\.facebook\.com\/[A-Za-z0-9][A-Za-z0-9._-]*\/posts\/(?:[A-Za-z0-9_-]+\/)?(?:[0-9]+|pfbid[A-Za-z0-9]+)\/?$/,
    ).describe("Facebook post URL.").optional(),
    feedback_id: z.string().min(1).max(1024).regex(/^[A-Za-z0-9_+\/=-]+$/)
        .describe("Feedback ID from the previous response.").optional(),
    cursor: z.string().min(1).max(35000).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "Cursor from the previous response.",
    ).optional(),
    sort: z.enum(["most_relevant", "all"]).describe(
        "Most relevant or all comments. Default 'most_relevant'.",
    ).optional(),
}).strict();
