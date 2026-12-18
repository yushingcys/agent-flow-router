// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Xiaohongshu PGY: Get PGY blogger note cases v2 (cross-platform)",
        summary: "Get PGY blogger note cases v2 (cross-platform)",
        description:
            '### Purpose:\n- Paginated note cases of a blogger (v2). A **separate endpoint** from `/get_blogger_notes`:\n  wider coverage (incl. cross-platform notes) and a different response shape\n- **Use this when `/get_blogger_notes` returns an empty list**\n- The two endpoints differ in note_type values and return fields; do not mix them\n### Request Body Parameters:\n- user_id: **required**, blogger user ID\n- page_number: page number from 1\n- page_size: **1-8** (fixed at 8 on the PGY web page, cannot be larger)\n- note_type: 0=all (default), 1=image-text, 2=video\n- order_type: 1=newest (default), 2=most read, 3=most engaged\n### Return:\n- noteList[]: each item has noteInfo (noteId / title / imageUrl / notePublishTime /\n  noteType / impNum / readNum / engageNum / favNum) + userInfo\n- total: total notes matching the filters\n### Paging:\n- Change page_number only, keep other params identical; an empty array means no more data\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_notes_v2_api_v1_xiaohongshu_pgy_get_blogger_notes_v2_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_notes_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
