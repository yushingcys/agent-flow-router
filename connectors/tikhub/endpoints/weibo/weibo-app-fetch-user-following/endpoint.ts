// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user following",
        summary: "Get user following",
        description:
            '### Purpose:\n- Get the following list of the specified user, returning the profiles of followed users\n  (nickname, avatar, bio, followers count, latest post, etc.).\n### Parameters:\n- uid: User ID (required)\n- since_id: Pagination cursor in "timestamp|offset" format. Don\'t pass for the first request,\n  use the returned since_id for subsequent requests\n    - since_id json path: $.data.since_id\n- sort_type: Sort type\n    - 1: Sort by latest post time in descending order (recently posted first)\n    - 2: Sort by following time in descending order (recently followed first, default)\n### Return:\n- Following list data\n    - data.users: Array of followed users, each item holds the profile in its `user` field\n      (data.users[].user)\n    - data.since_id: Next pagination cursor, absent when there is no more data\n    - data.total_cnt: Total following count\n### Note:\n- This endpoint uses the Weibo mobile (m.weibo.cn) H5 API and relies on the server-side\n  cached logged-in cookie; an expired cookie results in an error\n- About 20 items per page. Uses cursor pagination (since_id), not page numbers\n- The absence of since_id in the response means the end of the list has been reached; that last\n  response may still carry a final batch of fewer than 20 items\n- User profiles are nested under data.users[].user, which differs from the followers endpoint',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_following_api_v1_weibo_app_fetch_user_following_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_user_following" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
