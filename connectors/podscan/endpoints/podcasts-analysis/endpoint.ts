import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/analysis */
export default defineEndpoint({
    meta: {
        displayName: "Get Guest and Sponsor History",
        summary:
            "Get a podcast's most frequent guests, sponsors and hosts, plus a " +
            "catch-up summary.",
        description:
            "Up to 50 guests and 50 sponsors with how many episodes each " +
            "appeared on, the hosts, and a summary of the latest analyzed " +
            "episode.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/analysis" },
    input: { schema: { pathParams: zPathParams } },
});
