import { z } from "zod";

/** GET /homedepot/product query (https://litescrape.com/docs/homedepot-product, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zHomedepotProductQuery = z.object({
    url: z.string().min(1).max(4096).describe(
        "Public HTTPS product URL on this retailer's site.",
    ),
}).strict();
