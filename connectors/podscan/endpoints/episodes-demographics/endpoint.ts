import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /episodes/{episode}/demographics */
export default defineEndpoint({
    meta: {
        displayName: "Get Episode Demographics",
        summary:
            "Estimate who listens to one episode: age, gender, income, region " +
            "and interests.",
        description:
            "The audience profile of a single episode, read from its full " +
            "content: gender skew, age bands, purchasing power, education, " +
            "regions, industries, media habits, family status and brand " +
            "loyalty.",
        categories: ["podcasts"],
        notes: [
            "An AI estimate from the content, not a listener survey. Some " +
            "values can be null.",
        ],
    },
    request: { method: "GET", path: "/episodes/{episode}/demographics" },
    input: { schema: { pathParams: zPathParams } },
});
