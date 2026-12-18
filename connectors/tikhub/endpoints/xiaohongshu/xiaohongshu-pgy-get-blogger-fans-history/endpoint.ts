// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Xiaohongshu PGY: Get PGY blogger fans growth history",
        summary: "Get PGY blogger fans growth history",
        description:
            '### Purpose:\n- Fans growth curve over time ("Fans Analysis → Fans Trend")\n### Request Body Parameters:\n- user_id: **required**, blogger user ID\n- increase_type: 1=**cumulative total** (default), 2=**daily increment**\n- date_type: 1=last 30 days (default), 2=last 60 days\n### Return:\n- list[]: daily data points\n- fansNumInc: net growth over the period\n- fansNumIncRate: growth rate over the period\n### Tip:\n- Defaults match the PGY web page (cumulative total + last 30 days)\n- Pass increase_type=2 for the daily-increment curve\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_fans_history_api_v1_xiaohongshu_pgy_get_blogger_fans_history_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_fans_history",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
