// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY note detail",
        summary: "Get PGY note detail",
        description:
            '### Purpose:\n- Get detail data of a single PGY (Pugongying) note\n### Request Body Parameters:\n- note_id: Note ID, e.g. "6a20edfa0000000021020951"\n### Return:\n- Note detail data:\n    - Basics: noteId / noteLink / title / content / type / createTime\n    - Author: userId / name / headPhoto\n    - Media: imagesList[] (url with width/height) / videoInfo\n    - Metrics: impNum / readNum / likeNum / favNum / cmtNum\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_note_detail_api_v1_xiaohongshu_pgy_get_note_detail_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_note_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
