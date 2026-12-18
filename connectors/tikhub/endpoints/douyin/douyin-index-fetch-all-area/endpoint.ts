// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get all area list",
        summary: "Get all area list",
        description:
            "### Purpose:\n- Get all supported area list for Douyin Index\n### Return:\n- Hierarchical list of provinces and cities, used as region filter parameter in keyword index APIs",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_all_area_api_v1_douyin_index_fetch_all_area_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/index/fetch_all_area" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
