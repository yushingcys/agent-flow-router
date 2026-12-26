import { z } from "zod";

/** GET /amazon/seller-reviews query (https://litescrape.com/docs/amazon-seller-reviews, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonSellerReviewsQuery = z.object({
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
    rating: z.number().int().min(1).max(5).describe(
        "Number of stars. Leave blank when filtering by sentiment.",
    ).optional(),
    sentiment: z.enum(["all", "positive", "critical"]).describe(
        "Choose all feedback, positive ratings of four or five stars, or critical ratings of three stars or fewer. Default 'all'.",
    ).optional(),
    page: z.number().int().min(1).max(100).describe(
        "Page number, starting at one. Each page covers five ratings, and a rating without a comment is left out. Continue while next_page is present. Default 1.",
    ).optional(),
    limit: z.number().int().min(1).max(5).describe(
        "Maximum number of reviews to return. Default 5.",
    ).optional(),
}).strict();
