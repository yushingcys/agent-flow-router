// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Community Highlights",
        summary: "Fetch Reddit APP Community Highlights",
        description:
            '### Purpose:\n- Fetch featured highlight content of a specified Reddit APP community, including popular posts and important announcements\n### Parameters:\n- subreddit_id: Subreddit ID starting with "t5_", can be obtained from fetch_subreddit_info endpoint\n### Returns:\n- JSON data of community highlights containing:\n  - Featured post list\n  - Pinned announcements\n  - Important community updates\n  - Recommended content\n### Note:\n- **APP API ID format differs from Web API, requires type prefix**\n- Subreddit ID prefix: t5_ (e.g., t5_2qh0u)',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_community_highlights_api_v1_reddit_app_fetch_community_highlights_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_community_highlights",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
