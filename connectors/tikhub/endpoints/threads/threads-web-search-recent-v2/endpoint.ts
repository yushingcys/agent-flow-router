// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Search recent content V2",
        summary: "Search recent content V2",
        description:
            "### Purpose:\n- Search recent Threads content grouped by thread\n\n### Parameters:\n- query: Search keyword, for example bitcoin\n- end_cursor: Optional pagination cursor. Omit on the first page, then pass next_cursor from the previous page\n- exact_match: Match the exact phrase, defaults to false\n- start_time: Optional start time in Unix seconds, for example 1735689600\n- end_time: Optional end time in Unix seconds, for example 1735775999. Must be at or after start_time\n\n### Pagination:\n- When has_more is true, use the same endpoint, query and filters for the next page.\n- Cursors are valid for one hour. There are no more results when has_more is false or next_cursor is null.\n\n### Return:\n- Search result data, including:\n    - threads: List of threads with fields such as id, thread_type and thread_items\n        - thread_items: Items in the thread, each containing a post object\n        - post: Includes pk, code, caption.text, taken_at, user and like_count when available\n        - post.text_post_app_info: Reply, repost and quote counts for the post\n        - post.image_versions2, post.video_versions and post.carousel_media: Images, videos and carousel media\n    - has_more: Whether another page is available\n    - next_cursor: Cursor for the next page, or null on the last page",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_recent_v2_api_v1_threads_web_search_recent_v2_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_recent_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.004 },
        },
    },
});
