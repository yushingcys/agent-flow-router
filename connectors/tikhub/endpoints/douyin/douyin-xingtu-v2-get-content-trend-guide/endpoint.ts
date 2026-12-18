// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Content Trend Guide",
        summary: "Get Content Trend Guide",
        description:
            "### Purpose:\n- Get content trend guide data (CDN static JSON, no cookie needed)\n- Price: 0.002$ / time\n### Return:\n- Content trend guide data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_content_trend_guide_api_v1_douyin_xingtu_v2_get_content_trend_guide_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_content_trend_guide",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
