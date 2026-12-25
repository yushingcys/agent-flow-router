import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/search/by/guid */
export default defineEndpoint({
    meta: {
        displayName: "Find Podcast by GUID",
        summary: "Find a podcast by its podcast namespace GUID.",
        description:
            "Turn a podcast:guid value into the full Podscan show record with " +
            "its pd_ id, reach, ratings and contacts.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/search/by/guid" },
    input: { schema: { queryParams: zQueryParams } },
});
