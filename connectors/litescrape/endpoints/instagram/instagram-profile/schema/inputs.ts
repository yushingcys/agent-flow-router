import { z } from "zod";

/** GET /instagram/profile query (https://litescrape.com/docs/instagram-profile, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramProfileQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_.]{1,30}$/).describe(
        "Instagram username without @.",
    ),
    trim: z.boolean().describe(
        "Return a compact profile containing public identity and counts. Default false.",
    ).optional(),
}).strict();
