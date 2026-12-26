// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Search posts V2",
        summary: "Search posts V2",
        description:
            "### Purpose:\n- Search top Threads posts. Threads are expanded into individual posts, deduplicated by post ID within each page\n\n### Parameters:\n- query: Search keyword, for example bitcoin\n- end_cursor: Optional pagination cursor. Omit on the first page, then pass next_cursor from the previous page\n- exact_match: Match the exact phrase, defaults to false\n- start_time: Optional start time in Unix seconds, for example 1735689600\n- end_time: Optional end time in Unix seconds, for example 1735775999. Must be at or after start_time\n\n### Pagination:\n- When has_more is true, use the same endpoint, query and filters for the next page.\n- Cursors are valid for one hour. There are no more results when has_more is false or next_cursor is null.\n\n### Return:\n- Search result data, including:\n    - results: List of posts. Each entry contains:\n        - post: Post data such as pk, code, caption.text, like_count and taken_at\n        - user: Author data such as pk, username, full_name, profile_pic_url and is_verified\n        - post.text_post_app_info: Reply, repost and quote counts\n        - post.image_versions2, post.video_versions and post.carousel_media: Images, videos and carousel media\n    - has_more: Whether another page is available\n    - next_cursor: Cursor for the next page, or null on the last page",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_posts_v2_api_v1_threads_web_search_posts_v2_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_posts_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.004 },
        },
    },
});
