// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Preset Search",
        summary: "Get Zhihu Preset Search",
        description:
            "### Purpose:\n- Get Zhihu Preset Search\n### Parameters:\n- None\n### Returns:\n- Zhihu Preset Search",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_preset_search_api_v1_zhihu_web_fetch_preset_search_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_preset_search" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
