// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Article Stats (H5)",
        summary: "Get WeChat MP Article Stats (H5)",
        description:
            "### Purpose:\n- Fetch comment counts for a WeChat MP article via the H5 channel.\n- Read count / likes / shares / favorites are **not available** here: they are returned as\n  `null` and listed in `$.data.unavailable[]` (never faked as `0`). Use\n  `/fetch_article_stats` when you need them.\n- Price: 0.01$/request\n### Parameters:\n- url: WeChat MP article URL.\n- raw: Optional, default True. True = include raw counter fields; False = counts only.\n### Returns:\n- comment_count / elected_comment_count; other metrics are null and listed in unavailable[]",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_article_stats_h5_api_v1_wechat_mp_v2_fetch_article_stats_h5_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_article_stats_h5",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
