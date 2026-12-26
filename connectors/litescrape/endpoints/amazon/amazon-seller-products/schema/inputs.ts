import { z } from "zod";

/** GET /amazon/seller-products query (https://litescrape.com/docs/amazon-seller-products, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonSellerProductsQuery = z.object({
    seller_id: z.string().regex(/^A[A-Z0-9]{9,19}$/).describe(
        "Seller ID from an Amazon seller profile URL.",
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
    page: z.number().int().min(1).max(100).describe(
        "Page number, starting at one. Default 1.",
    ).optional(),
    limit: z.number().int().min(1).max(60).describe(
        "Maximum number of products to return. Default 20.",
    ).optional(),
}).strict();
