import { z } from "zod";

/** GET /amazon/search query (https://litescrape.com/docs/amazon-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonSearchQuery = z.object({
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
    k: z.string().min(1).describe("Search words. Supply either k or node.")
        .optional(),
    node: z.string().regex(/^[0-9]+$/).describe(
        "Browse category ID. Supply either node or k.",
    ).optional(),
    s: z.enum([
        "relevanceblender",
        "price-asc-rank",
        "price-desc-rank",
        "review-rank",
        "date-desc-rank",
        "exact-aware-popularity-rank",
    ]).describe(
        "Ordering for the product listings. Default 'relevanceblender'.",
    ).optional(),
    rh: z.string().describe(
        "Comma-separated Amazon filter tokens, such as n:16318031,p_72:1248897011.",
    ).optional(),
    dc: z.boolean().describe(
        "Keep results tied to the original spelling of the query. Default false.",
    ).optional(),
    page: z.number().int().min(1).describe(
        "Result page to retrieve, starting at 1. Default 1.",
    ).optional(),
}).strict();
