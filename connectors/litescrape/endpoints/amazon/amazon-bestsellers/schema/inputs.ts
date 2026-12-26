import { z } from "zod";

/** GET /amazon/bestsellers query (https://litescrape.com/docs/amazon-bestsellers, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonBestsellersQuery = z.object({
    department: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,79}$/).describe(
        "Storefront department such as books or electronics.",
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
    category_id: z.string().regex(/^[0-9]{1,20}$/).describe(
        "Numeric category ID from a chart link.",
    ).optional(),
    chart: z.enum([
        "bestsellers",
        "new-releases",
        "movers-and-shakers",
        "most-wished-for",
        "most-gifted",
    ]).describe("Ranking to browse. Default 'bestsellers'.").optional(),
    page: z.number().int().min(1).max(2).describe(
        "Page number, starting at one. Default 1.",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Maximum number of products to return. Default 30.",
    ).optional(),
}).strict();
