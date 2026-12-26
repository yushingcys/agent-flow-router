import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/latest/episode */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Episode",
        summary: "Get a podcast's most recent episode with its transcript.",
        description:
            "The newest episode of one show with transcript, summary, hosts, " +
            "guests, sponsors and topics. Cached for 30 seconds.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/latest/episode" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
