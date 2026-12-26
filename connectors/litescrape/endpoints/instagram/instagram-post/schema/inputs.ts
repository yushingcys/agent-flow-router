import { z } from "zod";

/** GET /instagram/post query (https://litescrape.com/docs/instagram-post, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramPostQuery = z.object({
    url: z.string().describe("HTTPS Instagram post, reel or TV URL."),
    trim: z.boolean().describe("Return compact media details. Default false.")
        .optional(),
}).strict();
