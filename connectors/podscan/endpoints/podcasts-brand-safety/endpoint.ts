import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/brand-safety */
export default defineEndpoint({
    meta: {
        displayName: "Rate Podcast Brand Safety",
        summary: "Rate a podcast's brand safety across the 12 GARM categories.",
        description:
            "GARM risk over the last 10 or so assessed episodes: highest risk " +
            "level, the usual advertiser recommendation, the risk spread, and a " +
            "category breakdown with transcript evidence.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/brand-safety" },
    input: { schema: { pathParams: zPathParams } },
});
