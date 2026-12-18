// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Web: 批量查询Gift ID对应的礼物名称/Batch get gift names by gift IDs",
        summary:
            "批量查询Gift ID对应的礼物名称/Batch get gift names by gift IDs",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_gift_names_by_ids_api_v1_tiktok_web_fetch_gift_names_by_ids_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/web/fetch_gift_names_by_ids",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.025 },
        },
    },
});
