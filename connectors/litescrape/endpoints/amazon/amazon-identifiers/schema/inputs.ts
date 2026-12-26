import { z } from "zod";

/** GET /amazon/identifiers query (https://litescrape.com/docs/amazon-identifiers, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonIdentifiersQuery = z.object({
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
    asin: z.string().regex(/^[A-Z0-9]{10}$/).describe(
        "Ten-character Amazon product ID. Amazon publishes identifiers for some products only. The list is empty when the product page shows none.",
    ).optional(),
    barcode: z.string().regex(/^(?:[0-9]{8}|[0-9]{9}[0-9X]|[0-9]{12,14})$/)
        .describe(
            "Numeric GTIN, UPC, EAN, or ISBN to search for. Returns Amazon's search results for the barcode, which can include other products. Look up the ASIN to confirm its identifiers.",
        ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Maximum number of products to return. Default 10.",
    ).optional(),
}).strict();
