import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/search/by/rss */
export default defineEndpoint({
    meta: {
        displayName: "Find Podcasts by RSS Feed",
        summary: "Match one RSS feed url, or up to 50, to podcasts.",
        description:
            "Resolve feed urls to Podscan shows. Fuzzy matching handles a " +
            "missing protocol, www, letter case, trailing slashes and prefix " +
            "services.",
        categories: ["podcasts"],
        notes: [
            "Send rss_feed or rss_feeds.",
            "A valid feed Podscan does not know yet is queued for discovery: " +
            "try again later.",
        ],
    },
    request: { method: "GET", path: "/podcasts/search/by/rss" },
    input: { schema: { queryParams: zQueryParams } },
});
