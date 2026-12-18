// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Article Stats",
        summary: "Get WeChat MP Article Stats",
        description:
            '### Purpose:\n- Pass an article URL to get its interaction metrics (reads / likes / "wow" / shares / favorites / comments).\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- url: WeChat MP article URL (`https://mp.weixin.qq.com/s/…`). E.g. `https://mp.weixin.qq.com/s/TSNQKkRpN1qbKsT7BvzqIw`\n- raw: Optional, default True. True=full raw stats object (with `show_*` visibility flags); False=simplified counts only.\n### Return:\n- Article interaction stats\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified counts):\n- `data` contains 7 count fields:\n    - `$.data.read_num`: read count\n    - `$.data.like_count`: like count\n    - `$.data.old_like_count`: "wow" count (old "Looking")\n    - `$.data.share_count`: share count\n    - `$.data.collect_count`: favorite count\n    - `$.data.comment_count`: comment count\n    - `$.data.star_num`: star / like count\n#### `raw=true` (raw):\n- `data` is the full raw stats object: all counts of `raw=false` (same names and meanings), plus visibility / status flags:\n    - Counts: `$.data.read_num` / `$.data.like_count` / `$.data.old_like_count` / `$.data.share_count` / `$.data.collect_count` / `$.data.comment_count` / `$.data.star_num`\n    - Visibility flags: `$.data.show_like` / `$.data.show_old_like` / `$.data.show_share` / `$.data.show_co...',
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_article_stats_api_v1_wechat_mp_v2_fetch_article_stats_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_article_stats",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
