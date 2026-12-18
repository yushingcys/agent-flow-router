// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Check if Subreddit is Muted",
        summary: "Check if Subreddit is Muted",
        description:
            '### Purpose:\n- Check if a specified Reddit subreddit is muted by the current user\n### Parameters:\n- subreddit_id: Subreddit ID starting with "t5_", can be obtained from fetch_subreddit_info endpoint\n### Returns:\n- JSON data of mute status containing:\n  - isMuted: Boolean value indicating if muted\n  - subredditId: Subreddit ID\n### Note:\n- **APP API ID format differs from Web API, requires type prefix**\n- Subreddit ID prefix: t5_ (e.g., t5_2qh0u)',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/check_subreddit_muted_api_v1_reddit_app_check_subreddit_muted_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/check_subreddit_muted",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
