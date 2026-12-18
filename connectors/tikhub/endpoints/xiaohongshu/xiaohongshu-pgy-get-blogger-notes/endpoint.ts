// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY blogger note cases",
        summary: "Get PGY blogger note cases",
        description:
            '### Purpose:\n- Paginated note list of a blogger ("Note Data → Note Cases" on the PGY blogger page)\n- To inspect sponsored posts only, set note_type=3\n### Request Body Parameters:\n- user_id: **required**, blogger user ID\n- page_number: page number from 1 (note: this endpoint uses page_number, not page_num)\n- page_size: **1-8** (fixed at 8 on the PGY web page, cannot be larger)\n- note_type: 4=all (default), 3=sponsored, 1=image-text, 2=video\n  **Warning**: the same parameter means something else in /get_blogger_notes_rate\n  and /get_blogger_core_data (1=image-text, 2=video, 3=both). Copying note_type=3\n  across silently switches "sponsored" to "image-text+video" with no error\n- order_type: 1=newest (default), 2=most read, 3=most engaged\n- advertise_switch: 1=all traffic incl. sponsored (default), 0=organic only\n- feature_tag: filter by feature tag, e.g. "韩系" (see featureTags in blogger detail)\n- content_tag: filter by content category, e.g. "美妆" (see contentTags in blogger detail)\n- is_third_platform: 1=cross-platform sponsored notes only, 0=no limit (default)\n### Return:\n- list[]: notes with noteId / title / imgUrl (cover) / date (publish date) / isVideo\n- Metrics: readNum / likeNum / collectNum / thirdReadUserNum (off-site readers)\n- Sponsorship: isAdvertise / brandName\n- total: match count (varies with filters — use it to compute page count)\n- Feed noteId into /get_note_detail for full body, media and engagement data\n- **Note**: cover key here is `imgUrl`; `/get_blogger_n...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_notes_api_v1_xiaohongshu_pgy_get_blogger_notes_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_notes",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
