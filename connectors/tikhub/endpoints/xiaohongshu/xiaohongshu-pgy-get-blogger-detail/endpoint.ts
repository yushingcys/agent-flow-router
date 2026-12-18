// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY blogger detail",
        summary: "Get PGY blogger detail",
        description:
            '### Purpose:\n- Get full profile of a single blogger (PGY blogger homepage header)\n- The response already embeds many metrics, so other blogger endpoints are often unnecessary\n### Request Body Parameters:\n- user_id: Blogger user ID, e.g. "5c668b3e0000000012021605"\n### Return:\n- Profile: userId / name / redId / headPhoto / location / personalTags\n- Commercial: image-text & video quotes, cooperation status, MCN agency\n- Tags: contentTags / featureTags\n- Metrics: fans count, medians, last-30d impressions\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty data just burns quota\n- HTTP 400 → not charged (malformed params, or upstream unavailable/error)',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_detail_api_v1_xiaohongshu_pgy_get_blogger_detail_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
