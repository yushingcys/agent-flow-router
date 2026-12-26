import { z } from "zod";

/** GET /instagram/highlights query (https://litescrape.com/docs/instagram-highlights, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramHighlightsQuery = z.object({
    handle: z.string().min(1).max(30).regex(/^[A-Za-z0-9_.]+$/).describe(
        "Instagram username without @. Supply a handle or a numeric user ID.",
    ).optional(),
    user_id: z.string().regex(/^[1-9][0-9]{0,29}$/).describe(
        "Instagram account ID. When both fields are supplied, they must identify the same account.",
    ).optional(),
}).strict();
