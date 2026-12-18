// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit APP Dynamic Search Results",
        summary: "Fetch Reddit APP Dynamic Search Results",
        description:
            '### Purpose:\n- Perform Reddit APP dynamic search, supporting posts, communities, comments, media, and users\n### Parameters:\n- query: Search keywords or expression; post searches may match only some terms in titles or post bodies. See the syntax reference below\n- search_type: Search type, options:\n  - post: Search posts (default)\n  - community: Search communities/subreddits\n  - comment: Search comments\n  - media: Search media (images/videos/GIFs)\n  - people: Search users\n- sort: Sort method (only for post/comment/media types), options:\n  - RELEVANCE: By relevance\n  - HOT: Hot/trending\n  - TOP: Most popular\n  - NEW: Newest\n  - COMMENTS: By comment count (only for post type)\n- time_range: Time range (only for post/media types), options:\n  - all: All time\n  - year: Past year\n  - month: Past month\n  - week: Past week\n  - day: Today\n  - hour: Past hour\n- safe_search: Safe search setting, "unset" or "strict"\n- allow_nsfw: Allow NSFW content, "0" or "1"\n- after: Pagination cursor; when need_format=true, pass pageInfo.endCursor unchanged to fetch the next page\n- need_format: Defaults to false; true reduces data to children and pageInfo, retaining core result content and pagination\n### Returns:\n- need_format=false: Original nested search result data\n- need_format=true: data contains only:\n  - children: Results containing the corresponding post, comment, community or author content for search_type\n  - pageInfo: Available pagination fields, including endCursor, startCursor, hasNextPag...',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_dynamic_search_api_v1_reddit_app_fetch_dynamic_search_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_dynamic_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
