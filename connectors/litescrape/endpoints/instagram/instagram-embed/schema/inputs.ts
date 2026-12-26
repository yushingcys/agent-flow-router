import { z } from "zod";

/** GET /instagram/embed query (https://litescrape.com/docs/instagram-embed, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramEmbedQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_.]{1,30}$/).describe(
        "Instagram username without @.",
    ),
}).strict();
