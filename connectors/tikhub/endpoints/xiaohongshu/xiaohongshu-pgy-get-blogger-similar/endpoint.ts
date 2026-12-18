// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY similar bloggers",
        summary: "Get PGY similar bloggers",
        description:
            '### Purpose:\n- Given one blogger, return similar bloggers ("Similar Bloggers" on the blogger page)\n- Typical use: pick one good benchmark blogger, then expand by similarity\n### Request Body Parameters:\n- user_id: **required**, target blogger user ID\n- page_num: page number from 1\n- page_size: **1-4** (fixed at 4 on the PGY web page)\n### Return:\n- Same shape as the note blogger square (kols[] + total), parsing code is reusable\n- Similar bloggers usually number from a few to a few dozen; total is the cap\n### Paging:\n- Change page_num only; an empty array means no more data\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_similar_api_v1_xiaohongshu_pgy_get_blogger_similar_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_similar",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
