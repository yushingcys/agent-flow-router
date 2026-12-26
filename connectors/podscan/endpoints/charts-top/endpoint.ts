import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /charts/{platform}/{countryCode}/{category}/top */
export default defineEndpoint({
    meta: {
        displayName: "Get Top Chart Podcasts",
        summary:
            "Get the highest-ranked podcasts in one Apple Podcasts or Spotify " +
            "chart.",
        description: "The first places of one chart category in one country.",
        categories: ["podcasts"],
        notes: [
            "Chart categories are not Podscan genres: take them from " +
            "podscan#charts/{platform}/{countryCode}/categories.",
        ],
    },
    request: {
        method: "GET",
        path: "/charts/{platform}/{countryCode}/{category}/top",
    },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
