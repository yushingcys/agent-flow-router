import { z } from "zod";

/** GET /amazon/shop query (https://litescrape.com/docs/amazon-shop, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonShopQuery = z.object({
    url: z.string().max(2048).regex(
        /^https:\/\/www\.amazon\.com\/shop\/[A-Za-z0-9_.-]{1,100}\/?(?:[?#].*)?$/,
    ).describe("Amazon creator storefront URL."),
    page_token: z.string().min(1).max(4096).describe(
        "Token from the previous response.",
    ).optional(),
    pageToken: z.string().min(1).max(4096).describe("Same as page_token.")
        .optional(),
}).strict();
