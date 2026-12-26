import { z } from "zod";

/** GET /facebook/post query (https://litescrape.com/docs/facebook-post, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookPostQuery = z.object({
    url: z.string().max(400).regex(
        /^https:\/\/www\.facebook\.com\/[A-Za-z0-9][A-Za-z0-9._-]*\/posts\/(?:[A-Za-z0-9_-]+\/)?(?:[0-9]+|pfbid[A-Za-z0-9]+)\/?$/,
    ).describe(
        "Public Facebook post permalink with its page and post id, such as https://www.facebook.com/<page>/posts/<id>. Other hosts (facebook.com, m., mbasic., web.), query strings, permalink.php?story_fbid=<id>&id=<page id>, and a page's /<page>/photos/.../<id> and /<page>/videos/.../<id> links are read as that permalink.",
    ),
}).strict();
