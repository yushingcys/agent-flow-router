// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Xiaohongshu PGY: Get PGY blogger performance metrics",
        summary: "Get PGY blogger performance metrics",
        description:
            '### Purpose:\n- Overall content performance of a blogger, for judging quality and consistency\n### Request Body Parameters:\n- user_id: **required**, blogger user ID\n- business: note scope, 0=organic (default), 1=**sponsored**\n- note_type: 3=image-text+video (default), 1=image-text, 2=video\n  **Warning**: differs from /get_blogger_notes, where 4=all and 3=sponsored\n- date_type: 1=last 30 days (default), 2=last 90 days\n- advertise_switch: 1=all traffic (default), 0=organic only\n### Return:\n- Medians: impMedian / readMedian / interactionMedian\n- Rates: engagement rate, completion rate, 100-like / 1000-like note ratio\n- Percentile vs peers (e.g. impMedianBeyondRate)\n### Tip:\n- Set business=1 and compare against business=0 to see how the blogger performs on sponsored content\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_notes_rate_api_v1_xiaohongshu_pgy_get_blogger_notes_rate_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_notes_rate",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
