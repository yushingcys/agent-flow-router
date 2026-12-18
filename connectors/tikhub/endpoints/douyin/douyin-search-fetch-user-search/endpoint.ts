// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch user search",
        summary: "Fetch user search",
        description:
            '### Purpose:\n- Fetch a list of users from Douyin App based on search keywords.\n- Supports filtering by fan count and user type.\n\n### Notes:\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- Only user information is returned. No videos, music, or hashtags.\n\n### Parameters:\n- keyword: Search keyword, e.g., "AI"\n- cursor: Pagination cursor (0 for first page)\n- douyin_user_fans: Fan count filter\n  - Empty: No limit\n  - "0_1k": Below 1000 fans\n  - "1k_1w": 1,000 to 10,000 fans\n  - "1w_10w": 10,000 to 100,000 fans\n  - "10w_100w": 100,000 to 1,000,000 fans\n  - "100w_": Above 1,000,000 fans\n- douyin_user_type: User type filter\n  - Empty: No limit\n  - "common_user": Regular user\n  - "enterprise_user": Enterprise-verified user\n  - "personal_user": Personal-verified user\n- search_id: Search session ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "AI",\n    "cursor": 0,\n    "douyin_user_fans": "",\n    "douyin_user_type": "",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `cursor`: Cursor for next page\n- `has_more`: Whether more data is available (1=Yes, 0=No)\n- `user_list[]`: List of users\n  - `user_info`:\n    - `uid`: User ID\n    - `nickname`: Nickname\n    - `gender`: Gender (0=Unknown, 1=Male, 2=Female)\n    - `unique_id`: Douyin ID\n    - `sec_uid`: Secured UID\n    - `signature`: Personal bio\n    - `follower_count`: Number of followers\n    - `avatar_thumb.url_list`: List ...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_user_search_api_v1_douyin_search_fetch_user_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_user_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
