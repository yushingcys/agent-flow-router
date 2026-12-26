import { defineEndpoint } from "@shared/core";
import { zBusinessUnitPath } from "../../schema/common.ts";
import { zLatestReviewsQuery } from "./schema/inputs.ts";

/** GET /v1/business-units/{businessUnitId}/reviews/latest - up to five. */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Reviews",
        summary: "Get a business's five most recent reviews.",
        description:
            "Read up to five of the most recent consumer reviews of a " +
            "business, each with stars, title, text, language, " +
            "verification flag, date and the reviewer's display name. For " +
            "the full history or a date range use " +
            "/business-units/{businessUnitId}/reviews.",
    },
    request: {
        method: "GET",
        path: "/business-units/{businessUnitId}/reviews/latest",
    },
    input: {
        schema: {
            pathParams: zBusinessUnitPath,
            queryParams: zLatestReviewsQuery.optional(),
        },
    },
});
