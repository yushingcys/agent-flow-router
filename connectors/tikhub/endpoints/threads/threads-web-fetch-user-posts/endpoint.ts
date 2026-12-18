// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get user posts (no pagination)",
        summary: "Get user posts (no pagination)",
        description:
            "### Purpose:\n- Get Threads user's post list\n- Price: 0.002$ / time\n\n### ⚠️ No pagination\n- A single call returns all available data (~25 items). There is no way to fetch more.\n- The `end_cursor` parameter is reserved and currently has no effect — do not rely on it.\n\n### Parameters:\n- user_id: User ID, for example: 63625256886, can be obtained from user profile API\n- end_cursor: Pagination cursor. No pagination supported; passing it has no effect\n### Return:\n- User post list data, including:\n    - threads: Post list array\n    - next_cursor: Next page cursor (always null)\n    - has_more: Has more data\n    - Each post contains:\n        - id: Post ID\n        - text: Post text content\n        - user: Publisher information\n        - image_versions2: Image information\n        - video_versions: Video information\n        - like_count: Like count\n        - text_post_app_info: Post app information\n        - etc...",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_user_posts_api_v1_threads_web_fetch_user_posts_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/fetch_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
