import { z } from "zod";

/** GET /instagram/tagged-posts query (https://litescrape.com/docs/instagram-tagged-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramTaggedPostsQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_.]{1,30}$/).describe(
        "Enter the exact Instagram username without @. Matching ignores case. This searches up to 12 public posts per page. It does not list the full Tagged tab.",
    ),
    topic: z.string().min(1).max(200).describe(
        "Choose the topic page to check, such as coffee. Defaults to the handle. Instagram may have no topic page for a username. Try a related topic or the display name.",
    ).optional(),
    cursor: z.string().min(1).max(8192).describe(
        "Pass next_cursor from the previous response for the same topic. Omit for the first page. A page with no matches can still have a next cursor.",
    ).optional(),
}).strict();
