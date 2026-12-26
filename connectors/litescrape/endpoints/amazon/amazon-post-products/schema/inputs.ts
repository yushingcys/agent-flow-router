import { z } from "zod";

/** GET /amazon/post-products query (https://litescrape.com/docs/amazon-post-products, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonPostProductsQuery = z.object({
    creator: z.string().regex(/^[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}$/).describe(
        "Creator handle from the Amazon Shop URL.",
    ),
    post_id: z.string().regex(/^(?:amzn1\.ideas\.)?[A-Z0-9]{5,32}$/).describe(
        "List ID from a creator's collection URL, with or without the amzn1.ideas. prefix.",
    ),
    limit: z.number().int().min(1).max(200).describe(
        "Maximum number of products to return. Default 50.",
    ).optional(),
}).strict();
