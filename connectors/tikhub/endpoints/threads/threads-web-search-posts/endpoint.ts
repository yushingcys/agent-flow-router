// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Search posts",
        summary: "Search posts",
        description:
            "### Purpose:\n- Search Threads posts\n- Price: 0.002$ / time\n### Parameters:\n- query: Search keyword, for example: bitcoin\n### Return:\n- Search result data, including:\n    - results: Post list array, each containing:\n        - post: Post content (pk, caption, like_count, taken_at, etc.)\n        - user: Author info (pk, username, profile_pic_url, is_verified, etc.)\n        - Media info (image_versions2, video_versions, carousel_media, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_posts_api_v1_threads_web_search_posts_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
