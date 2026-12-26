import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/search/by/itunesid */
export default defineEndpoint({
    meta: {
        displayName: "Find Podcast by Apple ID",
        summary: "Find a podcast by its Apple Podcasts (iTunes) id.",
        description:
            "Turn an Apple Podcasts id into the full Podscan show record with " +
            "its pd_ id, reach, ratings and contacts.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/search/by/itunesid" },
    input: { schema: { queryParams: zQueryParams } },
});
