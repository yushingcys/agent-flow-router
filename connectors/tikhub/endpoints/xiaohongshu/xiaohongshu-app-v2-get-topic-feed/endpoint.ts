// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get topic feed",
        summary: "Get topic feed",
        description:
            '### Purpose:\n- Get notes list under a specified topic, supports sorting by trending or latest, using cursor pagination\n### ⚠️ Billing Notice:\n- If a wrong or non-existent topic page ID is passed, the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- page_id: Topic page ID (required), e.g. "5c1cc866febed9000184b7c1"\n    - Can be obtained from single note API or search API\n- sort: Sort type\n    - "trend": Trending (default)\n    - "time": Latest\n- cursor_score: Pagination cursor score, pass last item\'s cursor_score from previous response\n- last_note_id: Last note ID from previous page\n- last_note_ct: Last note create time from previous page\n- session_id: Session ID, keep consistent for pagination\n- first_load_time: First load timestamp, keep consistent for pagination\n- source: Source, default "normal"\n### Return:\n- Topic notes list data\n### Pagination Guide:\n- First request: only pass page_id and sort, leave others empty\n- Next page: pass fields from last item of previous response:\n    - cursor_score ← items[-1].cursor_score\n    - last_note_id ← items[-1].id\n    - last_note_ct ← items[-1].create_time\n- Recommended to also pass session_id and first_load_time for session consistency',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_topic_feed_api_v1_xiaohongshu_app_v2_get_topic_feed_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_topic_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
