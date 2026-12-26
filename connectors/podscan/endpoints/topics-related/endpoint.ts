import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /topics/{topicId}/related */
export default defineEndpoint({
    meta: {
        displayName: "List Related Topics",
        summary: "List the topics most often discussed alongside a given one.",
        description:
            "Topics that share episodes with this one, most frequent first.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topics/{topicId}/related" },
    input: { schema: { pathParams: zPathParams } },
});
