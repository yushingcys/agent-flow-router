import { defineEndpoint } from "@shared/core";
import { zProductPath } from "../../schema/common.ts";

/** GET /api/v2/product_ratings/{product_id} - satisfaction scores. */
export default defineEndpoint({
    meta: {
        displayName: "Get Software Ratings",
        summary: "Get a software product's satisfaction scores on G2.",
        description:
            "Read one product's satisfaction scores: ease of use, ease of " +
            "setup, ease of admin, quality of support, meets " +
            "requirements, ease of doing business with, and product " +
            "direction. For the overall star rating use " +
            "/products/{product_id}.",
    },
    request: { method: "GET", path: "/product_ratings/{product_id}" },
    input: { schema: { pathParams: zProductPath } },
});
