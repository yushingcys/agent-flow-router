// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get details of specified music",
        summary: "Get details of specified music",
        description:
            "### Purpose:\n- Get details of specified music\n### Parameters:\n- music_id: Music id\n### Return:\n- Music details data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_music_detail_api_v1_tiktok_app_v3_fetch_music_detail_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_music_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
