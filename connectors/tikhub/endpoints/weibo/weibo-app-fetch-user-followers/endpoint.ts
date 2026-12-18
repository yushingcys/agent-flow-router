// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user followers",
        summary: "Get user followers",
        description:
            "### Purpose:\n- Get the followers (fans) list of the specified user, returning follower profiles\n  (nickname, avatar, bio, followers count, latest post, etc.).\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starting from 1 (default 1)\n### Return:\n- Followers list data\n    - data.list.users: Array of follower users\n    - data.list.next_page: Next page number, None or 0 when there is no more data\n    - data.list.display_total_number: Total followers count\n### Note:\n- This endpoint uses the Weibo mobile (m.weibo.cn) H5 API and relies on the server-side\n  cached logged-in cookie; an expired cookie results in an error\n- Paginate by incrementing `page`; there is no more data once `data.list.next_page` is empty or 0\n- Each page returns 20 items. Weibo filters out some accounts (blogger self-protection\n  strategy), so the actual number of items in a page may be less than 20\n- Weibo limits the pagination depth of the followers list (in practice `users` becomes an empty\n  array and `next_page` becomes 0 after roughly 1000 records)",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_followers_api_v1_weibo_app_fetch_user_followers_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_user_followers" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
