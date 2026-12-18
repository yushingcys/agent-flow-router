// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Related Articles",
        summary: "Get WeChat MP Related Articles",
        description:
            '### Purpose:\n- Pass an article URL to get the "related articles" at the bottom of the article. Articles without this feature return an empty list.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- url: WeChat MP article URL (long or short form). E.g. `https://mp.weixin.qq.com/s/TSNQKkRpN1qbKsT7BvzqIw` (this article has related articles disabled, returns empty)\n- raw: Optional, default True. True=full raw response; False=simplified projection.\n### Return:\n- Related article list\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified projection):\n- `data` is flattened into three fields:\n    - `$.data.ret`: return code (0 = OK)\n    - `$.data.count`: number of related articles\n    - `$.data.articles[]`: related article list (merged from whichever source list hits; `[]` when empty)\n#### `raw=true` (raw):\n- `data` is the full raw response:\n    - `$.data.article_size`: number of related articles (corresponds to `count` in simplified mode)\n    - `$.data.list[]`: raw related article list (corresponds to `articles` in simplified mode)\n    - `$.data.base_resp.ret`: return code (corresponds to `ret` in simplified mode); `base_resp.exportkey_token`: export token\n    - `$.data.empty_scene`: empty-result scene code; `$.data.show_rec_reason`: whether to show recommendation reason...',
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_related_articles_api_v1_wechat_mp_v2_fetch_related_articles_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_related_articles",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
