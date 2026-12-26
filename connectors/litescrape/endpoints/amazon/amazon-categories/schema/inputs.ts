import { z } from "zod";

/** GET /amazon/categories query (https://litescrape.com/docs/amazon-categories, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonCategoriesQuery = z.object({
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
    department: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,79}$/).describe(
        "Storefront department such as books or electronics. Examples: books, electronics, home-garden.",
    ).optional(),
    category_id: z.string().regex(/^[0-9]{1,20}$/).describe(
        "Category ID from Amazon Categories. Include the department for this category.",
    ).optional(),
}).strict();
