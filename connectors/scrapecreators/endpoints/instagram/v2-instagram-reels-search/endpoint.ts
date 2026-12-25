// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Search Reels",
        summary: "Find Google-indexed Instagram reels by keyword or phrase.",
        description:
            "Find Google-indexed Instagram reels by keyword or phrase. Results are best-effort, not a complete Instagram search. For a custom date range, send both start_date and end_date in the same request. Reels must have an Instagram publication date within the range, inclusive in UTC. Google may miss reels it did not index with a matching date. Pages 1 through 11 are supported. Repeat the same query and filters when following next_page. A custom-range page with no matching reels returns an uncharged 404; if next_page is non-null, you can continue there. For Instagram-curated topic posts, use /v1/instagram/search/popular. For an exact hashtag across posts and reels, use /v1/instagram/search/hashtag.",
        docsUrl: "https://docs.scrapecreators.com/v2/instagram/reels/search",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/instagram/reels/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
