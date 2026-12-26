import { z } from "zod";

/** GET /amazon/deal-products query (https://litescrape.com/docs/amazon-deal-products, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonDealProductsQuery = z.object({
    deal_id: z.string().regex(/^[a-zA-Z0-9-]{4,64}$/).describe(
        "Deal ID from Amazon Deals.",
    ),
    amazon_domain: z.enum([
        "amazon.com",
        "amazon.ca",
        "amazon.com.mx",
        "amazon.com.br",
        "amazon.co.uk",
        "amazon.de",
        "amazon.fr",
        "amazon.it",
        "amazon.es",
        "amazon.nl",
        "amazon.se",
        "amazon.pl",
        "amazon.com.be",
        "amazon.ie",
        "amazon.co.jp",
        "amazon.in",
        "amazon.com.au",
        "amazon.sg",
        "amazon.ae",
        "amazon.sa",
        "amazon.com.tr",
        "amazon.eg",
        "amazon.co.za",
    ]).describe("Amazon storefront hostname. Default 'amazon.com'.").optional(),
    language: z.string().regex(/^[a-z]{2}_[A-Z]{2}$/).describe(
        "Storefront language and country.",
    ).optional(),
    sort_by: z.enum(["featured", "price_low", "price_high", "reviews"])
        .describe(
            "Order the products on each page by featured position, price, or rating. Sorting applies within each page of up to 30 products. Default 'featured'.",
        ).optional(),
    page: z.number().int().min(1).max(100).describe(
        "Page number, starting at one. Default 1.",
    ).optional(),
    limit: z.number().int().min(1).max(30).describe(
        "Maximum number of products to return. Default 30.",
    ).optional(),
}).strict();
