import { z } from "zod";

/** GET /instagram/highlight query (https://litescrape.com/docs/instagram-highlight, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramHighlightQuery = z.object({
    id: z.string().min(1).max(28).regex(/^[0-9]+$/).describe(
        "Highlight ID from the highlight URL.",
    ),
}).strict();
