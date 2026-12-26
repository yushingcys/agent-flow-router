import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/{episode} */
export default defineEndpoint({
    meta: {
        displayName: "Get Episode",
        summary:
            "Get one podcast episode with its transcript, topics, sponsors and " +
            "mentions.",
        description:
            "Everything on one episode: transcript, summary, hosts, guests, " +
            "timestamped sponsor reads with the ad text, public companies " +
            "mentioned with sentiment, topics and processing status.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/{episode}" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
