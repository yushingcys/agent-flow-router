import { z } from "zod";

/** GET /bing/product query (https://litescrape.com/docs/bing-product, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zBingProductQuery = z.object({
    product_token: z.string().min(1).max(24000).describe(
        "Product token from shopping_results in a Bing Shopping response.",
    ),
}).strict();
