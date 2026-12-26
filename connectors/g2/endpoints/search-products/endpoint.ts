import { defineEndpoint } from "@shared/core";
import { zSearchProductsQuery } from "./schema/inputs.ts";

/** GET /api/v2/products - G2 products by text, domain, vendor or category. */
export default defineEndpoint({
    meta: {
        displayName: "Search Software",
        summary: "Search software products on G2 by name, domain, vendor or " +
            "category.",
        description:
            "Find products listed on G2 by full-text search, name, slug, " +
            "website domain, vendor, category, star rating or minimum " +
            "review count. Each record carries the product's description, " +
            "star rating, review count, pricing tiers and G2 URL. Use " +
            "filter[category_id][] to list the products in a category.",
        notes: [
            "Without a filter this pages through every G2 product.",
        ],
    },
    request: { method: "GET", path: "/products" },
    input: { schema: { queryParams: zSearchProductsQuery.optional() } },
});
