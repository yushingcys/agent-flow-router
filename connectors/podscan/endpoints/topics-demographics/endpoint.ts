import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /topics/{topicId}/demographics */
export default defineEndpoint({
    meta: {
        displayName: "Get Topic Demographics",
        summary: "Profile the audiences of podcasts that discuss a topic.",
        description:
            "Age, gender, education, income, living area, leaning and family " +
            "status across the shows that talk about one topic, with each " +
            "show's own profile.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topics/{topicId}/demographics" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
