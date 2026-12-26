import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /sponsors/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Podcast Sponsors",
        summary: "Find a brand that sponsors podcasts by its name.",
        description:
            "Look up an advertiser to get its en_ id for the other sponsor " +
            "endpoints.",
        categories: ["podcasts", "ads"],
    },
    request: { method: "GET", path: "/sponsors/search" },
    input: { schema: { queryParams: zQueryParams } },
});
