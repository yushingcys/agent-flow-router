// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live-commerce performance",
        summary: "Get live-commerce performance",
        description:
            "### Purpose:\n- Query a creator's live-commerce capabilities and recent commercial performance.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n\n### Returns:\n- Live-commerce sessions, product categories, transaction performance,\n  audience, engagement, and related commercial metrics.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_commerce_info_api_v1_bilibili_huahuo_live_commerce_info_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/live_commerce_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
