import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /charts/countries/{countryCode}/trending */
export default defineEndpoint({
    meta: {
        displayName: "List Trending Podcasts by Country",
        summary:
            "List podcasts that are new to or climbing the charts in one " +
            "country.",
        description:
            "New entries and climbers across Apple Podcasts and Spotify, ranked " +
            "by a trending score with each show's best category.",
        categories: ["podcasts"],
    },
    request: {
        method: "GET",
        path: "/charts/countries/{countryCode}/trending",
    },
    input: { schema: { pathParams: zPathParams } },
});
