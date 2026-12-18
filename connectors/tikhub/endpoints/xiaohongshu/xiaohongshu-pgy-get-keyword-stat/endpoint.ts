// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: PGY keyword overview",
        summary: "PGY keyword overview",
        description:
            '### Purpose:\n- Site-wide popularity overview of a keyword, plus the profile of bloggers posting about it\n- Corresponds to the "Site Data" + "Blogger Profile" cards in the PGY content square\n### Request Body Parameters:\n- search_word: keyword, e.g. "面膜"\n### Return:\n| Object | Fields |\n|---|---|\n| `searchWordData` | `searchScore`, `noteNum`, `userNum`, `readNum`; each has a `*30bm` counterpart = 30-day change in percent |\n| `wordKolProfile` | Blogger profile: content category share, persona share |\n### Related:\n- `/get_keyword_daily` for the daily trend, `/get_keyword_related` for up/downstream keywords\n- The three endpoints are independent; call whichever you need\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_keyword_stat_api_v1_xiaohongshu_pgy_get_keyword_stat_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_keyword_stat",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
