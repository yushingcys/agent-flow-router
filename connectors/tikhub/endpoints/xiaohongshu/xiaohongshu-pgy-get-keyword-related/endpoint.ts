// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: PGY related keywords",
        summary: "PGY related keywords",
        description:
            '### Purpose:\n- What users search **before** and **after** this keyword ("Related Inspiration" card)\n- Typical use: expand one seed keyword into a candidate list, then compare each with\n  `/get_keyword_stat` to find low-competition but decent-volume terms\n### Request Body Parameters:\n- search_word: keyword, e.g. "面膜"\n### Return:\n- `upSearchWords[]` (upstream terms) and `downSearchWords[]` (downstream terms)\n- Each term carries `searchScore`, `readTotalCount`, `noteNum`, `relevanceRank`, `brandTag`\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_keyword_related_api_v1_xiaohongshu_pgy_get_keyword_related_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_keyword_related",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
