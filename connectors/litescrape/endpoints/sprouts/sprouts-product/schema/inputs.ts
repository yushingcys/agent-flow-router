import { z } from "zod";

/** GET /sprouts/product query (https://litescrape.com/docs/sprouts-product, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zSproutsProductQuery = z.object({
    url: z.string().min(1).max(4096).describe(
        "Public HTTPS product URL on this retailer's site.",
    ),
    store_id: z.string().min(1).max(8).regex(/^[0-9]{1,8}$/).describe(
        "Sprouts store location ID, such as 17650, whose in-store catalog to return.",
    ).optional(),
}).strict();
