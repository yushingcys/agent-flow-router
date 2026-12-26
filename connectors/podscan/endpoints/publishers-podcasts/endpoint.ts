import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /publishers/{publisherId}/podcasts */
export default defineEndpoint({
    meta: {
        displayName: "List Publisher Podcasts",
        summary: "List every show a podcast network or producer publishes.",
        description: "The shows of one publisher, page by page.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/publishers/{publisherId}/podcasts" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
