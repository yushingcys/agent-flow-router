// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu Web V3: Fetch homepage categories",
        summary: "Fetch homepage categories",
        description:
            "### Purpose:\n- Get homepage category channels\n### API Priority:\n- Xiaohongshu API priority: `App V2` > `App` > `Web V3 (this)` > `Web V2` > `Web`\n### Return:\n- Categories list",
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-Web-V3-API/fetch_homefeed_categories_api_v1_xiaohongshu_web_v3_fetch_homefeed_categories_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/web_v3/fetch_homefeed_categories",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
