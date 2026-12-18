// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get gift name by gift ID",
        summary: "Get gift name by gift ID",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_gift_name_by_id_api_v1_tiktok_web_fetch_gift_name_by_id_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/web/fetch_gift_name_by_id",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
