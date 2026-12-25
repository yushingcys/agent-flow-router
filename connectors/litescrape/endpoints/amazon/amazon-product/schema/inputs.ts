import { z } from "zod";

/** GET /amazon/product query (https://litescrape.com/docs/amazon-product, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonProductQuery = z.object({
    asin: z.string().regex(/^[A-Z0-9]{10}$/).describe(
        "Ten-character Amazon product identifier.",
    ),
    amazon_domain: z.string().describe(
        "Amazon storefront hostname. Default 'amazon.com'.",
    ).optional(),
    language: z.string().regex(/^[a-z]{2}_[A-Z]{2}$/).describe(
        "Storefront locale, such as en_US or ja_JP.",
    ).optional(),
    delivery_zip: z.string().min(1).max(32).describe(
        "Postal code used to determine delivery eligibility.",
    ).optional(),
    shipping_location: z.string().regex(/^[A-Z]{2}$/).describe(
        "Two-letter destination country code. Without delivery_zip or shipping_location, amazon.de, .fr, .es, .it, .co.uk, .nl, .pl, .se and .com.be price for delivery in their own country.",
    ).optional(),
    other_sellers: z.boolean().describe(
        "Include additional seller offers for this item. Default false.",
    ).optional(),
    all_related_products: z.boolean().describe(
        "Include every page of the related-product carousels. Default false.",
    ).optional(),
}).strict();
