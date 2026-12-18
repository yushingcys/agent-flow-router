// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get post comments (no pagination)",
        summary: "Get post comments (no pagination)",
        description:
            "### Purpose:\n- Get Threads post comments list\n- Price: 0.002$ / time\n\n### ⚠️ No pagination\n- A single call returns all available data (~25 items). There is no way to fetch more.\n- The `end_cursor` parameter is reserved and currently has no effect — do not rely on it.\n\n### Parameters:\n- post_id: Post ID, for example: 3390920896561588969\n- end_cursor: Pagination cursor. No pagination supported; passing it has no effect\n### Return:\n- Post comments list data, including:\n    - comments: Comment list\n    - next_cursor: Next page cursor (always null)\n    - has_more: Has more data",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_post_comments_api_v1_threads_web_fetch_post_comments_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/fetch_post_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
