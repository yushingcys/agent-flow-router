import { defineEndpoint } from "@shared/core";
import { zProductPath } from "../../schema/common.ts";
import { zGetProductQuery } from "./schema/inputs.ts";

/** GET /api/v2/products/{product_id} - one product. */
export default defineEndpoint({
    meta: {
        displayName: "Get Software Product",
        summary:
            "Get a software product's G2 profile, star rating and pricing " +
            "tiers.",
        description:
            "Read one G2 product by UUID or slug: description, domain, " +
            "star rating, review count, pricing tiers with prices, " +
            "deployment, licensing, support and training options, target " +
            "company sizes and supported countries. Add " +
            "include=vendor,categories for its vendor and categories.",
    },
    request: { method: "GET", path: "/products/{product_id}" },
    input: {
        schema: {
            pathParams: zProductPath,
            queryParams: zGetProductQuery.optional(),
        },
    },
});
