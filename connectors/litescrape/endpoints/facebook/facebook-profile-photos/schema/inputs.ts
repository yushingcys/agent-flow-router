// deno-lint-ignore-file no-control-regex -- the vendor pattern bans control characters
import { z } from "zod";

/** GET /facebook/profile-photos query (https://litescrape.com/docs/facebook-profile-photos, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookProfilePhotosQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/).describe(
        "Facebook handle or Page ID. Supply a handle or URL.",
    ).optional(),
    url: z.string().regex(
        /^https:\/\/(?:www\.|m\.)?facebook\.com\/(?:[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/?|profile\.php\?id=[0-9]{1,24})$/,
    ).describe("Facebook profile or Page URL.").optional(),
    cursor: z.string().min(1).max(32768).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "Cursor from the previous response.",
    ).optional(),
    next_page_id: z.string().min(1).max(32768).regex(/^[^\x00-\x1f\x7f]+$/)
        .describe("Collection ID from the previous response.").optional(),
}).strict();
