import { z } from "zod";

/** GET /amazon/offers query (https://litescrape.com/docs/amazon-offers, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonOffersQuery = z.object({
    asin: z.string().regex(/^[A-Z0-9]{10}$/).describe(
        "Ten-character Amazon product ID.",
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
        "Offer page, starting at one. Default 1.",
    ).optional(),
}).strict();
