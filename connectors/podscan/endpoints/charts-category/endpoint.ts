import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /charts/{platform}/{countryCode}/{category} */
export default defineEndpoint({
    meta: {
        displayName: "Get Full Podcast Chart",
        summary:
            "Get every ranked show in one Apple Podcasts or Spotify chart.",
        description:
            "Rank, name, publisher, movement and podcast id for a whole chart " +
            "category in one country.",
        categories: ["podcasts"],
        notes: [
            "Chart categories are not Podscan genres: take them from " +
            "podscan#charts/{platform}/{countryCode}/categories.",
        ],
    },
    request: {
        method: "GET",
        path: "/charts/{platform}/{countryCode}/{category}",
    },
    input: { schema: { pathParams: zPathParams } },
});
