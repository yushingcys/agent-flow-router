import { defineEndpoint } from "@shared/core";
import { zProductPath } from "../../schema/common.ts";
import { zProductReviewsQuery } from "./schema/inputs.ts";

/** GET /api/v2/products/{product_id}/reviews - a product's user reviews. */
export default defineEndpoint({
    meta: {
        displayName: "Get Software Reviews",
        summary:
            "Read a software product's G2 reviews, filterable by reviewer " +
            "and rating.",
        description:
            "Page through the user reviews of one product: title, star " +
            "rating, the answers to what reviewers like, dislike and use " +
            "it for, country, dates and review URL. Filter by star " +
            "rating, NPS, company size, industry, role, country or " +
            "region.",
        notes: [
            "The integer ids some filters need (industry, role) are " +
            "listed in this endpoint's own meta: query once without them, " +
            "then narrow.",
        ],
    },
    request: { method: "GET", path: "/products/{product_id}/reviews" },
    input: {
        schema: {
            pathParams: zProductPath,
            queryParams: zProductReviewsQuery.optional(),
        },
    },
});
