import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/search/by/guid */
export default defineEndpoint({
    meta: {
        displayName: "Find Episodes by GUID",
        summary:
            "Find episodes by RSS item guid across all shows, one or up to 50.",
        description:
            "Resolve RSS guids to episodes. A self-assigned guid can match more " +
            "than one episode: use podscan#episodes/search/by/feed-and-guid " +
            "when you know the feed.",
        categories: ["podcasts"],
        notes: ["Send guid or guids."],
    },
    request: { method: "GET", path: "/episodes/search/by/guid" },
    input: { schema: { queryParams: zQueryParams } },
});
