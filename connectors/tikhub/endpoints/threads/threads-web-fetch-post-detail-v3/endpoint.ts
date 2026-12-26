// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get post detail V3 (lightweight)",
        summary: "Get post detail V3 (lightweight)",
        description:
            "### Purpose:\n- Get Threads post detail (V3, lightweight)\n\n### Choosing among the four post detail endpoints:\n- **fetch_post_detail_v3 (this one)**: use it when you only need engagement\n  metrics. Returns 11 flat fields, about 800 bytes - 1/15 the size of\n  fetch_post_detail. Takes a post URL.\n- **fetch_post_detail**: use it when you need the full nested structure\n  (author info, media list, etc.). Takes a post ID.\n- **fetch_post_detail_v2**: use it when you need direct media URLs and the\n  most complete fields. Takes a post URL or short code.\n- **fetch_post_detail_v4**: get a public post by numeric ID, short code or URL.\n  Returns the post, first-page replies and related threads in separate groups.\n\n### Parameters:\n- url: Full post URL, for example: https://www.threads.com/@zuck/post/DPVUglOjOUu\n### Return:\n- Post detail data, containing a `post` object:\n    - id: Post ID\n    - code: Post short code\n    - username: Author username\n    - text: Post text\n    - taken_at: Publish timestamp\n    - url: Post URL\n    - like_count: Like count\n    - reply_count: Reply count\n    - repost_count: Repost count\n    - quote_count: Quote count\n    - view_count: View count",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_post_detail_v3_api_v1_threads_web_fetch_post_detail_v3_get",
        categories: ["threads"],
    },
    request: {
        method: "GET",
        path: "/api/v1/threads/web/fetch_post_detail_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
