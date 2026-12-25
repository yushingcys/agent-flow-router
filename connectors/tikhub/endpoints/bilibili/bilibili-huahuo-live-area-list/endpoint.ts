// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live-streaming areas",
        summary: "Get live-streaming areas",
        description:
            "### Purpose:\n- Retrieve live content categories used by live creator marketplace filters.\n\n### Parameters:\n- None.\n\n### Returns:\n- First- and second-level live category IDs, names, and hierarchy.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_area_list_api_v1_bilibili_huahuo_live_area_list_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/live_area_list" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
