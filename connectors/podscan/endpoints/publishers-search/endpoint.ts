import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /publishers/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Podcast Publishers",
        summary:
            "Find podcast networks and producers by name, size or audience.",
        description:
            "Search publishers by name or description and filter by podcast " +
            "count, episode count, audience and verification.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/publishers/search" },
    input: { schema: { queryParams: zQueryParams } },
});
