import { defineEndpoint } from "@shared/core";
import { zBusinessUnitPath } from "../../schema/common.ts";
import { zReviewsQuery } from "./schema/inputs.ts";

/** GET /v1/business-units/{businessUnitId}/reviews - every service review. */
export default defineEndpoint({
    meta: {
        displayName: "Get Reviews",
        summary: "Read all of a business's reviews in full, with an optional " +
            "date range.",
        description:
            "Page through every service review of a business: stars, " +
            "title, text, language, verification flag, source, created, " +
            "updated and experience dates, and the reviewed location. " +
            "Narrow it with startDate and endDate.",
        notes: [
            "Needs the Insights API product on the key; a Display API key " +
            "answers 403.",
        ],
    },
    request: {
        method: "GET",
        path: "/business-units/{businessUnitId}/reviews",
    },
    input: {
        schema: {
            pathParams: zBusinessUnitPath,
            queryParams: zReviewsQuery.optional(),
        },
    },
});
