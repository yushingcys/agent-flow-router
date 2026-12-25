import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/chart-history */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast Chart History",
        summary:
            "Get a podcast's Apple and Spotify chart positions over the last 7 " +
            "to 30 days.",
        description:
            "Daily chart entries by platform, country and category, with a " +
            "trend per chart and the highest rank reached.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/chart-history" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
