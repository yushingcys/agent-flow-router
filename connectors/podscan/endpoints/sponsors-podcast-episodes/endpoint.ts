import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /sponsors/{sponsor}/podcasts/{podcast}/episodes */
export default defineEndpoint({
    meta: {
        displayName: "List Sponsored Episodes",
        summary:
            "List the latest episodes of one show where a given brand was the " +
            "sponsor.",
        description: "The evidence behind a sponsor and show pairing.",
        categories: ["podcasts", "ads"],
    },
    request: {
        method: "GET",
        path: "/sponsors/{sponsor}/podcasts/{podcast}/episodes",
    },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
