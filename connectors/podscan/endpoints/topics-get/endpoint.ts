import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /topics/{topicId} */
export default defineEndpoint({
    meta: {
        displayName: "Get Topic",
        summary:
            "Get a podcast topic's volume, growth and most recent mentions.",
        description:
            "One topic with its recent mentions and their sentiment, related " +
            "topics and trend.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topics/{topicId}" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
