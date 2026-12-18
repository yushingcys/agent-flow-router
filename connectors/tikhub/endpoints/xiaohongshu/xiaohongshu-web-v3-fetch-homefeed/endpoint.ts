// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu Web V3: Fetch homepage feed",
        summary: "Fetch homepage feed",
        description:
            "### Purpose:\n- Get homepage recommended notes\n### API Priority:\n- Xiaohongshu API priority: `App V2` > `App` > `Web V3 (this)` > `Web V2` > `Web`\n### Parameters:\n- num (max 40), cursor_score, category, need_filter_image\n### Return:\n- Recommended notes list",
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-Web-V3-API/fetch_homefeed_api_v1_xiaohongshu_web_v3_fetch_homefeed_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/web_v3/fetch_homefeed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
