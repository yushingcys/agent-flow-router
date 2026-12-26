import { z } from "zod";

/** GET /amazon/deals query (https://litescrape.com/docs/amazon-deals, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonDealsQuery = z.object({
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
    min_rating: z.number().int().min(1).max(5).describe(
        "Minimum product rating.",
    ).optional(),
    min_discount: z.number().int().min(1).max(100).describe(
        "Minimum discount percentage.",
    ).optional(),
    lightning: z.boolean().describe("Show only lightning deals. Default false.")
        .optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum number of deals to return. Default 30.",
    ).optional(),
}).strict();
