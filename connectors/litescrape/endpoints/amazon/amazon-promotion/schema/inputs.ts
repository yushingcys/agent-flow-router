import { z } from "zod";

/** GET /amazon/promotion query (https://litescrape.com/docs/amazon-promotion, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonPromotionQuery = z.object({
    promo_code: z.string().regex(/^[A-Za-z0-9]{5,32}$/).describe(
        "Code after /promocode/ in the promotion link. This is the code in the link, not the code entered at checkout.",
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
    limit: z.number().int().min(1).max(60).describe(
        "Maximum number of products to return. Default 20.",
    ).optional(),
}).strict();
