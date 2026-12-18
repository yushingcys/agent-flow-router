// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch user search V2",
        summary: "Fetch user search V2",
        description:
            '### Purpose:\n- Fetch a list of users from Douyin App based on search keywords.\n- Supports filtering by fan count and user type.\n\n### Notes:\n- Set `cursor` to 0.\n- Only user information is returned. No videos, music, or hashtags.\n\n### Parameters:\n- keyword: Search keyword, e.g., "AI"\n- cursor: Pagination cursor (0 for first page)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "AI",\n    "cursor": 0\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `cursor`: Cursor for next page\n- `has_more`: Whether more data is available (1=Yes, 0=No)\n- `user_list[]`: List of users\n  - `user_info`:\n    - `uid`: User ID\n    - `nickname`: Nickname\n    - `gender`: Gender (0=Unknown, 1=Male, 2=Female)\n    - `unique_id`: Douyin ID\n    - `sec_uid`: Secured UID\n    - `signature`: Personal bio\n    - `follower_count`: Number of followers\n    - `avatar_thumb.url_list`: List of thumbnail avatar URLs\n    - `avatar_medium.url_list`: List of medium avatar URLs\n    - `avatar_larger.url_list`: List of large avatar URLs\n    - `follow_status`: Whether followed\n    - `live_status`: Whether live\n    - `enterprise_verify_reason`: Enterprise verification info (if any)\n    - `versatile_display`: Display text (e.g., "Douyin ID: xxx")\n- `extra`:\n  - `now`: Current server timestamp\n  - `logid`: Request log ID\n  - `search_request_id`: Search request ID',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_user_search_v2_api_v1_douyin_search_fetch_user_search_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_user_search_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
