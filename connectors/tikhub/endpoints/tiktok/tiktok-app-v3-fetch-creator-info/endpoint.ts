// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get shopping creator information",
        summary: "Get shopping creator information",
        description:
            "### Purpose:\n- Get creator information, including the creator's basic information, number of fans, number of storefront products, shop live room and other information.\n### Parameters:\n- creator_uid: Creator uid\n### Return:\n- Creator information",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_creator_info_api_v1_tiktok_app_v3_fetch_creator_info_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_creator_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
