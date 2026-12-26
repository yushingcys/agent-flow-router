import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/{episodeId}/entities */
export default defineEndpoint({
    meta: {
        displayName: "List Episode People and Sponsors",
        summary: "List the hosts, guests and sponsors of one episode.",
        description:
            "The people and organizations on one episode, grouped by role, with " +
            "their en_ ids for podscan#entities/{entityId}.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/{episodeId}/entities" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
