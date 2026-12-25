// deno-lint-ignore-file no-control-regex -- the vendor pattern bans control characters
import { z } from "zod";

/** GET /facebook/search-events query (https://litescrape.com/docs/facebook-search-events, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookSearchEventsQuery = z.object({
    query: z.string().min(1).max(150).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "Search terms.",
    ),
    cursor: z.string().min(1).max(32768).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "Cursor from the previous response.",
    ).optional(),
}).strict();
