import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /topics/trending */
export default defineEndpoint({
    meta: {
        displayName: "List Trending Topics",
        summary:
            "List the topics rising fastest on podcasts today, this week or " +
            "this month.",
        description:
            "Topics ranked by mentions and growth, with related topics. Set " +
            "emerging for low-volume topics that are growing quickly.",
        categories: ["podcasts"],
        notes: [
            "While a list is being prepared Podscan answers 503 with code " +
            "trending_not_ready: wait a few minutes and call again.",
        ],
    },
    request: { method: "GET", path: "/topics/trending" },
    input: { schema: { queryParams: zQueryParams } },
});
