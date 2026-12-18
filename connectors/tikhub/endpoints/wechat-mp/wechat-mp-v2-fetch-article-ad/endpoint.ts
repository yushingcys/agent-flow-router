// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Article Ads",
        summary: "Get WeChat MP Article Ads",
        description:
            "### Purpose:\n- Pass an article URL to get the embedded ad slot info of the article. This endpoint responds relatively slowly, please be patient; articles without ads return empty.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- url: WeChat MP article URL. E.g. `https://mp.weixin.qq.com/s/TSNQKkRpN1qbKsT7BvzqIw` (this article has no ads, returns empty)\n- raw: Optional, default True. True=full raw response; False=flattened ad list.\n### Return:\n- Article ad slot info\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified projection):\n- `data` is the flattened ad list:\n    - `$.data.count`: number of ads (merged from `advertisement_info` and `ad_slot_data`)\n    - `$.data.ads[]`: ad item list (`[]` when no ads)\n#### `raw=true` (raw):\n- `data` is aggregated by the responses captured:\n    - `$.data.pages`: number of response pages\n    - `$.data.results[]`: full raw response per page (raw ad fields are inside `advertisement_info` / `ad_slot_data` of each page — the source of `ads` in simplified mode)",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_article_ad_api_v1_wechat_mp_v2_fetch_article_ad_post",
        categories: ["wechat"],
    },
    request: { method: "POST", path: "/api/v1/wechat_mp/v2/fetch_article_ad" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
