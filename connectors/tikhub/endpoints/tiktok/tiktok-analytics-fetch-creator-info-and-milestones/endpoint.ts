// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Analytics: Get creator info and milestones",
        summary: "Get creator info and milestones",
        description:
            '### Purpose:\n- Retrieve basic information and key metrics for TikTok creator accounts\n- View creator growth journey and important achieved milestones\n- Analyze creator account development trajectory, understand follower growth and content influence changes\n\n### Parameters:\n- user_id: Creator user ID, required parameter, can be obtained from user profile URL or TikTok backend\n\n### Return Description:\n- `user_id`: The requested creator ID\n- `creator_info`: The creator\'s basic information\n  - `nickname`: Creator\'s display name\n  - `sec_user_id`: Security user ID\n  - `unique_id`: Unique username\n  - `avatar_url`: Profile picture URL\n  - `follower_count`: Number of followers\n  - `like_count`: Total number of likes received\n- `milestones`: List of creator account milestones, each milestone includes:\n  - `milestone`: Milestone type ID\n  - `milestone_title`: Milestone title (e.g., "Reached 1 million followers")\n  - `milestone_year`: Year when the milestone was achieved\n  - `milestone_month_day`: Month and day when the milestone was achieved\n  - `creator_summary`: Milestone-related description\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/analytics/fetch_creator_info_and_milestones",\n  "params": {\n    "user_id": "107955"\n  },\n  "data": {\n    "user_id": "107955",\n    "creator_info": {\n      "avatar_url": "https://p19-pu-sign-useast8.tiktokcdn-us.com/tos-useast5-avt-0068-tx/ba67b11de451691939223e9d978e613a~tplv-tiktokx-cropcenter:720:720.webp",\n      "fo...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Analytics-API/fetch_creator_info_and_milestones_api_v1_tiktok_analytics_fetch_creator_info_and_milestones_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/analytics/fetch_creator_info_and_milestones",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
