import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/demographics */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast Demographics",
        summary:
            "Get a podcast's estimated audience: age, gender, income, region " +
            "and interests.",
        description:
            "An audience profile averaged over up to 12 recent episodes: gender " +
            "skew, age bands, purchasing power, education, regions, industries, " +
            "technology adoption, media habits, political leaning, family " +
            "status and brand loyalty.",
        categories: ["podcasts"],
        notes: [
            "An AI estimate from the content, not a listener survey. Some " +
            "values can be null.",
        ],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/demographics" },
    input: { schema: { pathParams: zPathParams } },
});
