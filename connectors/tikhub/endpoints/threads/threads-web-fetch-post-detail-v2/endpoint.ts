// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get post detail V2(supports URL)",
        summary: "Get post detail V2(supports URL)",
        description:
            "### Purpose:\n- Get Threads post detail (supports short code and full URL)\n- Price: 0.002$ / time\n### Parameters:\n- post_id: Post short code (optional), for example: DPVUglOjOUu, can be extracted from post URL, e.g., DPVUglOjOUu in https://www.threads.com/@taylorswift/post/DPVUglOjOUu\n- url: Full post URL (optional), for example: https://www.threads.com/@taylorswift/post/DPVUglOjOUu\n- Note: At least one of post_id or url must be provided\n### Return:\n- Post data grouped by role:\n    - post: The requested post itself (a single object), including post_id / code /\n      caption / user / like_count / direct_reply_count / repost_count / quote_count /\n      image_versions2 / video_versions / carousel_media, etc.\n    - replies: Comments on the post. Note this is only a small first-screen subset,\n      not the full comment list; call /fetch_post_comments for complete comments\n    - parent_thread: Parent post chain. Non-empty only when the requested post is itself a reply\n    - author_thread: The author's own thread continuation (subsequent posts by the same author)\n    - pinned_replies: Pinned comments\n- Note: The role is determined by which group a post appears in. Do NOT use a post's own\n  is_reply field to infer its role — when the requested post is itself a reply,\n  its is_reply is also true\n- replies / parent_thread / author_thread / pinned_replies are always arrays,\n  empty when there is no data",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_post_detail_v2_api_v1_threads_web_fetch_post_detail_v2_get",
        categories: ["threads"],
    },
    request: {
        method: "GET",
        path: "/api/v1/threads/web/fetch_post_detail_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
