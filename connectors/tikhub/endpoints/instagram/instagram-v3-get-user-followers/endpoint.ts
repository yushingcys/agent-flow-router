// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user followers list",
        summary: "Get user followers list",
        description:
            "### Purpose:\n- Get Instagram user's followers list\n- Returns all accounts that follow this user\n- Support pagination\n### Parameters:\n- username: Instagram username (required)\n- count: Number of users to fetch per request (default 12, max 100)\n- max_id: Pagination cursor, omit for first request, get from previous response `data.next_max_id`\n### Return:\n- `data.users`: Followers user list\n    - `pk`: User ID\n    - `username`: Username\n    - `full_name`: Full name\n    - `is_private`: Whether private account\n    - `is_verified`: Whether verified\n    - `profile_pic_url`: Profile picture URL\n- `data.next_max_id`: Next page cursor (use as max_id in next request)\n- `data.big_list`: Whether has more data\n- `data.page_size`: Page size\n- `data.status`: Status\n### Pagination usage:\n1. First request: Only pass `username` and `count` parameters\n2. Get `data.next_max_id` from response\n3. Next request: Pass `username`, `count`, and `max_id` (use next_max_id from previous)\n4. Repeat steps 2-3 until response has no `next_max_id` field",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_followers_api_v1_instagram_v3_get_user_followers_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_followers" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
