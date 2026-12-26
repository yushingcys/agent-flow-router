import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /employment/ratings */
export default defineEndpoint({
    meta: {
        displayName: "Track Glassdoor Ratings",
        summary: "Track a company's monthly Glassdoor rating, outlook and " +
            "recommendation rate.",
        description:
            "Overall rating on a 0 to 100 scale, the share of reviewers with a " +
            "positive outlook, the share who would recommend the employer, and " +
            "the review count.",
        categories: ["equities", "company-reviews"],
    },
    request: { method: "GET", path: "/employment/ratings" },
    input: { schema: { queryParams: zQueryParams } },
});
