import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /entities/{entityId}/appearances */
export default defineEndpoint({
    meta: {
        displayName: "List Appearances",
        summary: "List every podcast episode a person or brand appeared on.",
        description:
            "Episodes with their shows for one person or organization, by role, " +
            "show and date.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/entities/{entityId}/appearances" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
