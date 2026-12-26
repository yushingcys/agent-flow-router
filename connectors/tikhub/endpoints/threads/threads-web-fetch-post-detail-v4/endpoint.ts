// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Threads Web: Get post detail V4 by ID, short code or URL",
        summary: "Get post detail V4 by ID, short code or URL",
        description:
            "### Purpose:\n- Get a public Threads post by numeric ID, short code or URL\n\n### Parameters:\n- post_id: Numeric post ID (e.g. 3734981665899734318) or short code (e.g. DPVUglOjOUu)\n- url: Full post URL, for example https://www.threads.com/@taylorswift/post/DPVUglOjOUu\n- Provide post_id or url. The URL takes precedence if both are supplied.\n\n### Return:\n- Post detail data grouped by role:\n    - post: The requested post, including:\n        - post_id, code, taken_at, caption: Post ID, short code, publication time and text\n        - user: Author details including pk, username, full_name, profile_pic_url and is_verified\n        - like_count, direct_reply_count, repost_count, quote_count, reshare_count: Engagement counts\n        - image_versions2, video_versions, carousel_media: Images, videos and carousel media\n        - is_reply, reply_control, is_pinned_to_profile: Reply status, reply permissions and profile pin status\n    - replies: A subset of replies from the first page. Use /fetch_post_comments for additional replies\n    - parent_thread: Parent posts, if the requested post is a reply\n    - author_thread: Follow-up posts by the author in the same thread\n    - pinned_replies: Pinned replies\n    - success: Whether the requested post was retrieved\n    - raw_json_size: Character count of the serialized source JSON\n- The four related groups are arrays and may be empty. A requested reply still appears in post.",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_post_detail_v4_api_v1_threads_web_fetch_post_detail_v4_get",
        categories: ["threads"],
    },
    request: {
        method: "GET",
        path: "/api/v1/threads/web/fetch_post_detail_v4",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
