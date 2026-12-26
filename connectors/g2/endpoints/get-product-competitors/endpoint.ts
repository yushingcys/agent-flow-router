import { defineEndpoint } from "@shared/core";
import { zProductPath } from "../../schema/common.ts";
import { zCompetitorsQuery } from "./schema/inputs.ts";

/** GET /api/v2/products/{product_id}/competitors - alternatives. */
export default defineEndpoint({
    meta: {
        displayName: "Get Software Competitors",
        summary: "List the products G2 considers competitors of a software " +
            "product.",
        description: "List the alternatives to one product on G2, each with " +
            "description, domain, star rating, review count, pricing " +
            "tiers and G2 URL. Narrow it to one category when the product " +
            "spans several.",
    },
    request: { method: "GET", path: "/products/{product_id}/competitors" },
    input: {
        schema: {
            pathParams: zProductPath,
            queryParams: zCompetitorsQuery.optional(),
        },
    },
});
