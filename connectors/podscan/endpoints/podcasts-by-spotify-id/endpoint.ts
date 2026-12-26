import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/search/by/spotifyid */
export default defineEndpoint({
    meta: {
        displayName: "Find Podcast by Spotify ID",
        summary: "Find a podcast by its Spotify show id.",
        description:
            "Turn a Spotify show id into the full Podscan show record with its " +
            "pd_ id, reach, ratings and contacts.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/search/by/spotifyid" },
    input: { schema: { queryParams: zQueryParams } },
});
