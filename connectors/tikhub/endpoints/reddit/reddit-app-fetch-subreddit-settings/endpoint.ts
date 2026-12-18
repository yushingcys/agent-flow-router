// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Subreddit Settings",
        summary: "Fetch Reddit APP Subreddit Settings",
        description:
            '### Purpose:\n- Fetch settings information of a specified Reddit APP subreddit, including posting rules, flair settings, moderation settings, and other configurations\n### Parameters:\n- subreddit_id: Subreddit ID with format starting with t5_, e.g., "t5_2qh0u" (can be obtained from the fetch_subreddit_info endpoint)\n### Returns:\n- JSON data containing subreddit settings with the following main fields:\n  - subredditType: Subreddit type (public/private/restricted)\n  - submissionType: Allowed submission content types (any/link/self)\n  - allowImages: Whether images are allowed\n  - allowVideos: Whether videos are allowed\n  - allowPolls: Whether polls are allowed\n  - suggestedCommentSort: Suggested comment sort method\n  - spoilersEnabled: Whether spoiler tags are enabled\n  - allowedPostTypes: Allowed post types configuration\n  - contentOptions: Content options settings\n  - flairSettings: User/post flair settings\n### Notes:\n- You need to first get the subreddit ID (subreddit.id field) via the fetch_subreddit_info endpoint\n- Subreddit ID format must start with "t5_"\n- **APP API ID format differs from Web API, requires type prefix**\n- Subreddit ID prefix: t5_ (e.g., t5_2qh0u)',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_subreddit_settings_api_v1_reddit_app_fetch_subreddit_settings_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_subreddit_settings",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
