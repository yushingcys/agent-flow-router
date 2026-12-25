// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator rankings",
        summary: "Get creator rankings",
        description:
            "### Purpose:\n- Retrieve breakout, high-value, or top-tier creator rankings for rapid discovery.\n\n### Parameters:\n- `rank_cate`: Ranking type: `1` breakout creators, `2` high-value creators,\n  or `3` top-tier creators.\n- `tid_name`: Ranking category from `popular_up_tid_drop`; an empty string means all.\n- `page`: One-based page number.\n\n### Returns:\n- Creator ranks, profiles, and category-specific metrics. Breakout rankings\n  emphasize follower growth, high-value rankings emphasize median playback\n  and engagement, and top-tier rankings emphasize average metrics.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_up_list_api_v1_bilibili_huahuo_popular_up_list_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/popular_up_list" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
