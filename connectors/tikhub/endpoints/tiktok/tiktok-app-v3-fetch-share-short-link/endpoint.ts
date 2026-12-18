// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get share short link",
        summary: "Get share short link",
        description:
            "### Purpose:\n- Get share short link\n### Parameters:\n- url: Long link or link to convert\n### Return:\n- Short link",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_share_short_link_api_v1_tiktok_app_v3_fetch_share_short_link_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_share_short_link",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
