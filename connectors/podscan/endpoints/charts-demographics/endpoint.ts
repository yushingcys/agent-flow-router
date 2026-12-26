import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /charts/{platform}/{countryCode}/{category}/demographics */
export default defineEndpoint({
    meta: {
        displayName: "Get Chart Demographics",
        summary:
            "Profile the podcasts on one chart by language, region and audience " +
            "size.",
        description:
            "Language, region and audience size spread and average ratings for " +
            "the shows on a chart.",
        categories: ["podcasts"],
        notes: [
            "Chart categories are not Podscan genres: take them from " +
            "podscan#charts/{platform}/{countryCode}/categories.",
        ],
    },
    request: {
        method: "GET",
        path: "/charts/{platform}/{countryCode}/{category}/demographics",
    },
    input: { schema: { pathParams: zPathParams } },
});
