import { z } from "zod";

/** GET /facebook/post-transcript query (https://litescrape.com/docs/facebook-post-transcript, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookPostTranscriptQuery = z.object({
    url: z.string().max(400).regex(
        /^https:\/\/www\.facebook\.com\/(?:reel\/[0-9]{1,30}|[A-Za-z0-9][A-Za-z0-9._-]*\/posts\/(?:[A-Za-z0-9_-]+\/)?(?:[0-9]+|pfbid[A-Za-z0-9]+))\/?$/,
    ).describe("Facebook Reel or post URL."),
}).strict();
