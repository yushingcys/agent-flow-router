// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Search notes",
        summary: "Search notes",
        description:
            '### Purpose:\n- Search Xiaohongshu notes by keyword, supports multiple sort types, note type filters, and time filters\n### Parameters:\n- keyword: Search keyword (required), e.g. "美食推荐"\n- page: Page number, start from 1\n- sort_type: Sort type\n    - "general": General sort (default)\n    - "time_descending": Sort by time descending (latest)\n    - "popularity_descending": Sort by like count (most liked)\n    - "comment_descending": Sort by comment count (most commented)\n    - "collect_descending": Sort by collect count (most collected)\n    - "english_preferred": English preferred\n- note_type: Note type filter\n    - "不限": All types (default)\n    - "视频笔记": Video notes only\n    - "普通笔记": Image notes only\n    - "直播笔记": Live notes only\n- time_filter: Time filter\n    - "不限": All time (default)\n    - "一天内": Within 24 hours\n    - "一周内": Within 7 days\n    - "半年内": Within 6 months\n- search_id: Search ID, pass value from first search response for pagination\n- search_session_id: Search session ID, pass value from first search response for pagination\n- source: Source, default "explore_feed"\n- ai_mode: AI mode, 0=off, 1=on\n### Return:\n- Search result data, including note list and pagination info\n### Pagination Guide:\n- First request: only pass keyword and page\n- Next page: pass search_id and search_session_id from first search response',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/search_notes_api_v1_xiaohongshu_app_v2_search_notes_get",
        categories: ["xiaohongshu"],
    },
    request: { method: "GET", path: "/api/v1/xiaohongshu/app_v2/search_notes" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
