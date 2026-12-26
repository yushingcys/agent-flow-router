import { z } from "zod";

/** GET /target/product query (https://litescrape.com/docs/target-product, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTargetProductQuery = z.object({
    url: z.string().min(1).max(4096).describe(
        "Public HTTPS product URL on this retailer's site.",
    ),
    store_id: z.string().min(1).max(8).regex(/^[0-9]{1,8}$/).describe(
        "Store ID whose catalog, prices and availability to return, where the retailer offers them.",
    ).optional(),
}).strict();
