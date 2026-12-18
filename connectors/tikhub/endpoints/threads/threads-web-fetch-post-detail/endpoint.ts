// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get post detail",
        summary: "Get post detail",
        description:
            "### Purpose:\n- Get Threads post detail\n- Price: 0.002$ / time\n### Parameters:\n- post_id: Post ID (numeric only), for example: 3349029093483693129, can be obtained from other APIs. If using URL to get, call /fetch_post_detail_v2 API.\n### Return:\n- Post detail data, including:\n    - id: Post ID\n    - text: Post text content\n    - user: Publisher information\n    - image_versions2: Image information\n    - video_versions: Video information\n    - like_count: Like count\n    - text_post_app_info: Post app information\n    - etc...",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_post_detail_api_v1_threads_web_fetch_post_detail_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
