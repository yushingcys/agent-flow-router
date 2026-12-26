import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /v1/hotel_reviews/{hotel_id} */
export default defineEndpoint({
    meta: {
        displayName: "Read Guest Reviews",
        summary:
            "Read what guests say about a hotel: recent reviews, scores, pros " +
            "and cons.",
        description:
            "Overall score, a summary of praise and complaints, a score per " +
            "category and a page of recent reviews, newest first.",
        categories: ["hotels"],
    },
    request: { method: "GET", path: "/hotel_reviews/{hotel_id}" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
