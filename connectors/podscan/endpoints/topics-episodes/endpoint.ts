import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /topics/{topicId}/episodes */
export default defineEndpoint({
    meta: {
        displayName: "List Topic Episodes",
        summary: "List the latest episodes that discuss a topic, transcripts " +
            "included.",
        description:
            "The newest episodes on one topic, optionally only from shows of a " +
            "given audience size or with guests or sponsors. Covers the most " +
            "recent 1000 episodes: use since and before to go further back.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topics/{topicId}/episodes" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
