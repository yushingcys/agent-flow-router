// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get details of specified hashtag",
        summary: "Get details of specified hashtag",
        description:
            "### Purpose:\n- Get details of specified hashtag\n### Parameters:\n- ch_id: Hashtag id\n- region: Region, supports US, GB, FR, JP, VN, SG, default US\n### Return:\n- Hashtag details data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_hashtag_detail_api_v1_tiktok_app_v3_fetch_hashtag_detail_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_hashtag_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
