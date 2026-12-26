import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/related_podcasts */
export default defineEndpoint({
    meta: {
        displayName: "List Related Podcasts",
        summary: "List podcasts that listeners of a show also listen to.",
        description:
            "Shows related to one podcast, by content similarity or by the " +
            "directories' own related lists.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/related_podcasts" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
