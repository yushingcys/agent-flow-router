// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: PGY keyword daily trend",
        summary: "PGY keyword daily trend",
        description:
            '### Purpose:\n- Daily search trend of a keyword — tells whether it is rising, fading, or seasonal\n### Request Body Parameters:\n- search_word: keyword, e.g. "面膜"\n### Return:\n- `dailyData[]`: one entry per day with `dateKey`, `searchScore`, `noteNum`, `userNum`\n### Notes:\n- The time span is decided by PGY (about the last three months in practice); there is no\n  adjustable time parameter here\n- For aggregates and period-over-period change, use `/get_keyword_stat`\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_keyword_daily_api_v1_xiaohongshu_pgy_get_keyword_daily_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_keyword_daily",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
